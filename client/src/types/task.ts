// types/task.ts
export interface Task {
  id: string;
  title: string;
  description?: string;
  priority?: "LOW" | "MEDIUM" | "HIGH";
  dueDate?: string;
  status: "TODO" | "IN_PROGRESS" | "DONE";
}

export type CreateTaskInput = Omit<Task, "id" | "status">;
export type UpdateTaskInput = Partial<Omit<Task, "id">>;