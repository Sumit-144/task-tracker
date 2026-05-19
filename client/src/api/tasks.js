import {apiClient} from './apiClient';

/**
 * @param {string} projectId
 * @param {string | null} [cursor]
 */
export const getTasksByProject = async (projectId, cursor = null, limit = 2) => {

  const response = await apiClient.get(
    `/tasks/${projectId}`,
    {
      params : {
        ...(cursor && {cursor}),
        limit,
      }
    }
  );

  return response.data;
};

export const createTaskApi = async (
  projectId,
  data
) => {

  const response = await apiClient.post(`/tasks/${projectId}`, data);

  return response.data.task;
};

export const updateTaskApi = async (
  taskId,
  data
) => {


  const response = await apiClient.patch(`/tasks/${taskId}`, data);

  return response.data;
};

export const deleteTaskApi = async (taskId) => {


  const response = await apiClient.delete(`/tasks/${taskId}`);

  return response.data.task;
};