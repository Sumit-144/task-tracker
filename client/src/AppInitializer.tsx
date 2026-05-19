/**
 * AppInitializer is responsible for:
 * 1. Setting up the API client with the necessary handlers for token management and logout.
 * 2. Attempting to restore the user's session on app load (hard refresh) by calling the refresh token endpoint.
 * 3. Displaying a loading spinner while the session restoration process is underway.
 * 4. Rendering the app's children once the initialization is complete.
 */
import { useEffect, useState, ReactNode } from 'react';
import axios from 'axios';
import { useAuth } from './context/AuthContext';
import { injectAuthHandlers, setInMemoryToken } from './api/apiClient';

const AppInitializer = ({ children }: { children: ReactNode }) => {
  const { logout, setAccessToken, login } = useAuth();
  const [isRestoring, setIsRestoring] = useState(true);

  useEffect(() => {
    // 1. Hand the interceptor references to logout and setAccessToken
    injectAuthHandlers(logout, setAccessToken);

    // 2. Attempt silent session restore
    const restoreSession = async () => {
      try {
        const response = await axios.post(
          `${import.meta.env.VITE_API_URL}/auth/refresh`,
          {},
          { withCredentials: true }
        );
        const { accessToken, user } = response.data;
        setInMemoryToken(accessToken);
        login(accessToken, user);
      } catch {
        // No valid refresh token cookie — user needs to log in
        logout();
      } finally {
        setIsRestoring(false);
      }
    };

    restoreSession();
  }, []);

  if (isRestoring) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return <>{children}</>;
};

export default AppInitializer;