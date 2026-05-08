import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL;

/**
 * @param {string} projectId
 * @param {string | null} [cursor]
 */
export const getTasksByProject = async (projectId, cursor = null, limit = 2) => {
  const token = localStorage.getItem("token");

  const response = await axios.get(
    `${BASE_URL}/tasks/${projectId}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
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
  const token = localStorage.getItem("token");

  const response = await axios.post(
    `${BASE_URL}/tasks/${projectId}`,
    data,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data.task;
};

export const updateTaskApi = async (
  taskId,
  data
) => {
  const token = localStorage.getItem("token");

  const response = await axios.patch(
    `${BASE_URL}/tasks/${taskId}`,
    data,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

export const deleteTaskApi = async (taskId) => {
  const token = localStorage.getItem("token");

  const response = await axios.delete(
    `${BASE_URL}/tasks/${taskId}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data.task;
};