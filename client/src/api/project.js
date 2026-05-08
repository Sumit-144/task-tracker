import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL + '/projects';

export const getProjects = async (page = 1, limit = 6) => {
  const token = localStorage.getItem('token');

  const response = await axios.get(API_URL, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    params: {page, limit},
  });

  return response.data;
};

export const createProject = async (projectData) => {
    // Get the token
    const token = localStorage.getItem('token');
    // Make the api call
    const response = await axios.post(
        API_URL,
        projectData,
        {
            headers : {
                Authorization : `Bearer ${token}`
            }
        }
    );

    // Return the response
    return response.data
}

export const getProjectById = async (projectId) => {
  const token = localStorage.getItem("token");

  const response = await axios.get(`${API_URL}/${projectId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

export const updateProject = async (projectId, projectData) => {
  const token = localStorage.getItem("token");
  const response = await axios.put(
    `${API_URL}/${projectId}`,
    projectData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return response.data;
};

export const deleteProject = async (projectId) => {
  const token = localStorage.getItem("token");
  const response = await axios.delete(`${API_URL}/${projectId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};