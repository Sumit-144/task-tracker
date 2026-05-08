import { findProjectByIdAndUserId } from '../repositories/project.repo.js';
import type { CreateTaskInput, EditTaskInput } from '../validations/task.validation.js';
import { createTaskRepo, findTaskWithOwnershipRepo, editTaskRepo, deleteTaskRepo, findTasksByProjectIdRepo } from '../repositories/task.repo.js';
import { Status } from "../generated/prisma/enums.js";
import type { CursorPaginationQuery } from '../validations/pagination.validation.js';
import { decodeCursor, encodeCursor } from '../utils/cursor.js';
import { AppError } from '../utils/AppError.js';

export const createTaskService = async (
    taskData: CreateTaskInput,
    projectId: string,
    userId: string
) => {
    // Check if project exists and belongs to user
    const project = await findProjectByIdAndUserId(projectId, userId);
    if (!project) {
        throw new AppError("Project not found or unauthorised", 404);
    }
    // Enforce status as TODO for new tasks
    const task = await createTaskRepo({
        title: taskData.title,
        ...(taskData.description && { description: taskData.description }),
        ...(taskData.priority && { priority: taskData.priority }),
        ...(taskData.dueDate && { dueDate: taskData.dueDate }),
        project: {
            connect: { id: projectId }
        },
        status: Status.TODO
    });

    return task;
};

export const editTaskService = async (
    taskData: EditTaskInput,
    taskId: string,
    userId: string
) => {
    // 1. Check if task belongs to the project and project ownership check
    const task = await findTaskWithOwnershipRepo(taskId, userId);

    // 2. Throw error if any of the above fail
    if (!task) {
        throw new AppError("Task not found or unauthorised", 404);
    }

    // 3. Call the repo layer if all above pass
    const updatedTask = await editTaskRepo(taskId, taskData);

    return updatedTask;
}

export const deleteTaskService = async (
    taskId: string,
    userId: string
) => {
    //  Authorization check
    const task = await findTaskWithOwnershipRepo(taskId, userId);

    if (!task) {
        throw new AppError("Task not found or unauthorised", 404);
    }

    const deletedTask = await deleteTaskRepo(taskId);

    return deletedTask;
};

export const getTasksByProjectIdService = async (
    projectId: string,
    userId: string,
    query: CursorPaginationQuery
) => {
    // Check if project belongs to user
    const project = await findProjectByIdAndUserId(projectId, userId);
    // Throw error if check fails
    if (!project) {
        throw new AppError("Project not found or unauthorised", 404);
    }

    // Extract query params
    const { cursor, limit } = query;

    // Use decode cursor
    let decodedCursor: { createdAt: Date, id: string } | undefined;

    if (cursor) {
        decodedCursor = decodeCursor(cursor);
    }

    // Call repo layer if check passes
    const tasks = await findTasksByProjectIdRepo({
        projectId,
        userId,
        cursor: decodedCursor,
        take: limit + 1,
        skip: cursor ? 1 : 0
    });

    // Check if next page exists
    const hasNextPage = tasks.length > limit;

    // If next page exists then remove the last task
    const paginatedTasks = hasNextPage ?
        tasks.slice(0, limit) : tasks

    // Create a cursor on the last task
    // 1. Get last task
    const lastTask = paginatedTasks[paginatedTasks.length - 1];

    // 2. Encode the cursor
    const nextCursor =
        hasNextPage && lastTask
            ? encodeCursor({
                createdAt: lastTask.createdAt,
                id: lastTask.id
            }) :
            null;

    // Return the response
    return {
        data: paginatedTasks,
        pageInfo: {
            nextCursor,
            hasNextPage
        }
    }
};
