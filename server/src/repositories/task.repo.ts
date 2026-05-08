import prisma from '../config/prisma.js';
import type { Prisma } from '../generated/prisma/browser.js';
import type { EditTaskInput } from '../validations/task.validation.js';

type CreateTaskData = Prisma.TaskCreateInput;
type TaskUpdateInput = Prisma.TaskUpdateInput
type FindTasksByProjectIdParams = {
  projectId: string,
  userId: string,
  cursor?: {createdAt: Date, id: string},
  take: number,
  skip: number
}

export const createTaskRepo = async (data: CreateTaskData) => {
  return prisma.task.create({ data });
};

export const editTaskRepo = async (taskId: string, data: TaskUpdateInput) => {
  return prisma.task.update({ where: { id: taskId }, data });
};

export const deleteTaskRepo = async (taskId: string) => {
  return prisma.task.delete({ where: { id: taskId } });
};

export const findTaskWithOwnershipRepo = async (taskId: string, userId: string) => {
  return prisma.task.findFirst({
    where: {
      id : taskId,
      project : {
        userId : userId
      }
    }
  });
}

export const findTasksByProjectIdRepo = async ({
  projectId,
  userId,
  cursor,
  take,
  skip
}: FindTasksByProjectIdParams) => {
  return prisma.task.findMany({
    where: {
      projectId : projectId,
      project : {
        userId : userId
      }
    },

    orderBy :[
      {createdAt: "desc"},
      {id: "desc"}
    ],

    // If cursor exists then add and use the cursor
    ...(cursor && {
      cursor : {
        createdAt_id :{
          createdAt: cursor.createdAt,
          id: cursor.id
        },
      }
    }),
    skip,
    take
  });
}