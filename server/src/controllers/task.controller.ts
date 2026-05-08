import type { Request, Response, NextFunction } from 'express';
import { createTaskService, editTaskService, deleteTaskService, getTasksByProjectIdService } from '../services/task.service.js';
import type { CursorPaginationQuery } from '../validations/pagination.validation.js';
import { AppError } from '../utils/AppError.js';

export const createTask = async (req: Request<{ projectId: string }>, res: Response, next: NextFunction) => {
    try {
        const userId = req.user!.id;
        const projectId = req.params.projectId;

        if (!projectId) {
            throw new AppError('Project ID is required', 400);
        }

        const task = await createTaskService(
            req.body, // Already parsed in route using validate body
            projectId,
            userId
        );

        res.status(201).json({
            task
        });

    } catch (err: any) {
        next(err);
    }
};

export const editTask = async (req: Request<{ taskId: string }>, res: Response, next: NextFunction) => {
    try{
        const userId = req.user!.id;
        const taskId = req.params.taskId;

        if(!taskId){
            throw new AppError('Task ID is required', 400);
        }

        const editedTask = await editTaskService(req.body, taskId, userId);

        res.status(201).json({
            editedTask
        });
    }catch(err: any){
        next(err);
    }
}

export const deleteTask = async (req: Request<{ taskId: string }>, res: Response, next: NextFunction) => {
    try{
        const userId = req.user!.id;
        const taskId = req.params.taskId;

        if(!taskId){
            throw new AppError('Task ID is required', 400);
        }

        const deletedTask = await deleteTaskService(taskId, userId);

        res.status(201).json({
            deletedTask
        });
    }catch(err: any){
        next(err);
    }
}

export const getTasks = async (req: Request<{ projectId: string }>, res: Response, next: NextFunction) => {
    try{
        const userId = req.user!.id;
        const projectId = req.params.projectId;
        if(!projectId){
            throw new AppError('Project ID is required', 400);
        }
        // Extract pagination query from request
        const query = req.validatedQuery as CursorPaginationQuery;

        const tasks = await getTasksByProjectIdService(projectId, userId, query);

        res.status(200).json({
            tasks
        });
    }catch(err: any){
        next(err);
    } 
}
