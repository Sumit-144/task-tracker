import {apiClient, setInMemoryToken} from './apiClient';


export const register = async (userData) => {
  const response = await apiClient.post(`/auth/register`, userData);
  return response.data;
};

export const login = async (credentials) => {
  const response = await apiClient.post(`/auth/login`, credentials);
  // Sync the access token into module memory of api client immediately after login
  setInMemoryToken(response.data.accessToken)
  return response.data;
};

export const logout = async () => {
  const response = await apiClient.post('/auth/logout');
  setInMemoryToken(null);
  return response.data;
}