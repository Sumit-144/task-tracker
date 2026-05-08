import type { Request, Response, NextFunction } from 'express';
import { getUserProjects, createProjectService, getProjectByIdService, editProjectService, deleteProjectService } from '../services/project.service.js';
import { paginationQuerySchema, type PaginationQuery } from '../validations/pagination.validation.js';
import { AppError } from '../utils/AppError.js';

export const getProjects = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      throw new AppError('User ID not found in request', 400);
    }

    // Validate query params
    const {page, limit} = req.validatedQuery;

    // Call service
    const result = await getUserProjects({userId, page, limit});

    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};


export const createProject = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.user!.id;

    const project = await createProjectService(
      req.body,
      userId
    );

    res.status(201).json({
      project,
    });
  } catch (error) {
    next(error);
  }
};

export const editProject = async (req: Request<{ id: string }>, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.id;
    const projectId = req.params.id;
    if (!projectId) {
      throw new AppError('Project ID is required', 400);
    }
    const project = await editProjectService(projectId, req.body, userId);

    return res.status(200).json({
      project
    });
  } catch (err) {
    next(err)
  } 
};

export const deleteProject = async (req: Request<{ id: string }>, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.id;
    const projectId = req.params.id;
    if (!projectId) {
      throw new AppError('Project ID is required', 400);
    }
    const deletedProject = await deleteProjectService(projectId, userId);

    return res.status(200).json({
      deletedProject
    });
  } catch (err) {
    next(err)
  } 
};


export const getProjectById = async (req: Request<{ id: string }>, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.id;
    const projectId = req.params.id;
    if (!projectId) {
      throw new AppError('Project ID is required', 400);
    }
    const project = await getProjectByIdService(projectId, userId);

    return res.status(200).json({
      data: project
    });
  } catch (err) {
    next(err)
  }
}

