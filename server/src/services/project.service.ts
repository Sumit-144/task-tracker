import { findProjectsByUserId, createProjectRepo, findProjectByIdRepo, editProjectRepo, deleteProjectRepo, countProjectByUserId } from '../repositories/project.repo.js';
import { AppError } from '../utils/AppError.js';
import type { CreateProjectInput, EditProjectInput } from '../validations/project.validation.js';

type ProjectData = {
  name : string,
  userId : string,
  description? : string
}

type GetProjectInput = {
  userId: string,
  page: number,
  limit: number
}

export const getUserProjects = async ({userId, page, limit}: GetProjectInput) => {
  // Calculate skip
  const skip = (page - 1) * limit;
  const [projects, total] = await Promise.all([
    findProjectsByUserId({userId, skip, limit}),
    countProjectByUserId(userId)
  ]);

  const totalPages = Math.ceil(total / limit);

  return {
    data: projects,
    pagination: {
      page,
      limit,
      total,
      totalPages
    }
  };
};

export const createProjectService = async (
  { name, description }: CreateProjectInput,
  userId: string
) => {
  const projectData :ProjectData = {
    name,
    userId,
    ... (description !== undefined && { description })
  };
  
  const project = await createProjectRepo(projectData);

  return project;
};

export const getProjectByIdService = async (projectId: string, userId: string) => {
  const project = await findProjectByIdRepo(projectId);

  // Check if project exists
  if (!project) {
    throw new AppError("Project not found", 404);
  }

  // Ownership check
  if (project.userId !== userId) {
    throw new AppError('Unauthorized access to project', 403);
  }

  return project;
}

export const editProjectService = async (projectId: string, data: EditProjectInput, userId: string) => {
  const project = await findProjectByIdRepo(projectId);

  // Check if project exists
  if (!project) {
    throw new AppError("Project not found", 404);
  }

  // Ownership check
  if (project.userId !== userId) {
    throw new AppError('Unauthorized access to project', 403);
  }

  const updatedProject = await editProjectRepo(projectId, data);

  return updatedProject;
};

export const deleteProjectService = async (projectId: string, userId: string) => {
  const project = await findProjectByIdRepo(projectId);

  // Check if project exists
  if (!project) {
    throw new AppError("Project not found", 404);
  }

  // Ownership check
  if (project.userId !== userId) {
    throw new AppError('Unauthorized access to project', 403);
  }

  const deletedProject = await deleteProjectRepo(projectId);

  return deletedProject;
}