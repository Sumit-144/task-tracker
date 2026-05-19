import {apiClient} from './apiClient';

export const getProjects = async (page = 1, limit = 6) => {

  const response = await apiClient.get('/projects', {
    params: {page, limit},
  });

  return response.data;
};

export const createProject = async (projectData) => {
    // Make the api call
    const response = await apiClient.post('/projects', projectData);

    // Return the response
    return response.data
}

export const getProjectById = async (projectId) => {

  const response = await apiClient.get(`/projects/${projectId}`);

  return response.data;
};

export const updateProject = async (projectId, projectData) => {
  const response = await apiClient.put(`/projects/${projectId}`, projectData);
  return response.data;
};

export const deleteProject = async (projectId) => {
  const response = await apiClient.delete(`/projects/${projectId}`);
  return response.data;
};