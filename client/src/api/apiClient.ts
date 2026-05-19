// src/api/apiClient.ts
import axios from 'axios';

// These will be injected from AuthContext after setup
let logoutFn: (() => void) | null = null;
let setAccessTokenFn: ((token: string) => void) | null = null;

export const injectAuthHandlers = (
    logout: () => void,
    setAccessToken: (token: string) => void
) => {
    logoutFn = logout;
    setAccessTokenFn = setAccessToken;
};

// --- Shared axios instance ---

export const apiClient = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    withCredentials: true, // sends the HttpOnly refresh token cookie automatically every request
});

// --- Request interceptor: attach access token ---

apiClient.interceptors.request.use((config) => {
    const token = getAccessToken();
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// --- Refresh token state ---

let isRefreshing = false;
let refreshQueue: Array<(token: string) => void> = [];

const processQueue = (newToken: string) => {
    refreshQueue.forEach((queuedResolve) => queuedResolve(newToken));
    refreshQueue = [];
};

// --- Getter/setter for in-memory token ---
// apiClient can't call useAuth() — hooks only work in React components.
// So we keep a module-level copy of the token that stays in sync with context.

let inMemoryToken: string | null = null;

export const getAccessToken = () => inMemoryToken;
export const setInMemoryToken = (token: string | null) => {
    inMemoryToken = token;
};

// --- Response interceptor: handle 401s ---

apiClient.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        // Only attempt refresh on 401, and only once per request (_retry flag)
        if (error.response?.status !== 401 || originalRequest._retry) {
            return Promise.reject(error);
        }

        // If a refresh is already in progress, queue this request
        if (isRefreshing) {
            /**
             * This request cannot refresh itself because another refresh is already happening.
      
                So:
                1. Create a pending Promise
                2. Store instructions for retrying later
                3. Return pending Promise
                4. When refresh finishes, retry request and resolve Promise (later in code when processQueue is called)
             */
            return new Promise((promiseResolve) => {
                refreshQueue.push((newToken: string) => {
                    originalRequest.headers.Authorization = `Bearer ${newToken}`;
                    promiseResolve(apiClient(originalRequest)); // Retry original request with new token whenever this queued callback is executed after refresh completes.
                });
            });
        }

        // Mark this request as retried and start refreshing
        originalRequest._retry = true;
        isRefreshing = true;

        try {
            const response = await axios.post(
                `${import.meta.env.VITE_API_URL}/auth/refresh`,
                {},
                { withCredentials: true }
            );

            const newToken = response.data.accessToken;

            // Sync the new token into module memory and React context
            setInMemoryToken(newToken);
            setAccessTokenFn?.(newToken);

            // Retry all queued requests with the new token
            processQueue(newToken);

            // Retry the original request
            originalRequest.headers.Authorization = `Bearer ${newToken}`;
            return apiClient(originalRequest);
        } catch (refreshError) {
            // Refresh failed (reuse detected, expired, etc.) — hard logout
            refreshQueue = [];
            setInMemoryToken(null);
            logoutFn?.();
            return Promise.reject(refreshError);
        } finally {
            isRefreshing = false;
        }
    }
);