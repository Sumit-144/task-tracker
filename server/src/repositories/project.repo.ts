import prisma from '../config/prisma.js';

export const findProjectsByUserId = async ({
  userId,
  skip,
  limit
}:{
  userId: string,
  skip: number,
  limit: number
}) => {
    return prisma.project.findMany({
      where: { userId },
      skip,
      take: limit,
      orderBy: {
        createdAt: "desc"
      },
    });
}

export const countProjectByUserId = async (userId: string) => {
  return prisma.project.count({
    where: { userId }
  });
}

export const createProjectRepo = async (data: {
  name: string;
  description?: string;
  userId: string;
}) => {
  return prisma.project.create({
    data,
  });
};

export const findProjectByIdRepo = async (projectId: string) => {
  return prisma.project.findUnique({
    where: { id: projectId },
  });
}

export const findProjectByIdAndUserId = async (projectId: string, userId: string) => {
  return prisma.project.findFirst({
    where: { id: projectId, userId },
  });
}

export const editProjectRepo = async (projectId: string, data: {
  name: string;
  description?: string | undefined;
}) => {
  return prisma.project.update({
    where: { id: projectId },
    data:{
      name: data.name,
      description: data.description ?? null
    },
  });
};

export const deleteProjectRepo = async (
  projectId: string
) => {
  return prisma.project.delete({
    where : {
      id : projectId
    }
  });
}