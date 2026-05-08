import { z } from "zod";

export const createProjectSchema = z.object({
  name: z.string().min(2, "Project name must be at least 2 characters").max(100, "Project name must be less than 100 characters"),
  description: z.string().max(200, "Description must be less than 200 characters").optional()
});

export const editProjectSchema = z.object({
  name: z.string().min(2, "Project name must be at least 2 characters").max(100, "Project name must be less than 100 characters"),
  description: z.string().max(200, "Description must be less than 200 characters").optional()
});

export type CreateProjectInput = z.infer<typeof createProjectSchema>;
export type EditProjectInput = z.infer<typeof editProjectSchema>;