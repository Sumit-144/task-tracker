import { z } from "zod";

const startOfToday = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
};
const titleField = z.string().trim().min(2, "Task title must be at least 2 characters").max(100, "Task title must be less than 100 characters");
const descriptionField = z.string().trim().min(1).max(200, "Description must be less than 200 characters").optional();
const priorityField = z.enum(["LOW", "MEDIUM", "HIGH"]).optional();
const dueDateField = (refDate: () => Date) =>
  z.coerce.date().optional().refine(
    (date) => !date || date >= refDate(),
    "Due date cannot be in the past"
  );
const statusField = z.enum(["TODO", "IN_PROGRESS", "DONE"]).optional();

export const createTaskSchema = z.object({
  title: titleField,
  description: descriptionField,
  priority: priorityField,
  dueDate: dueDateField(startOfToday)
});


export const editTaskSchema = createTaskSchema.extend({
  title: titleField.optional(),
  description: descriptionField,
  priority: priorityField,
  status: statusField,
  dueDate: dueDateField(startOfToday),
}).refine((data) => Object.keys(data).length > 0, "At least one field must be provided for update");

export type EditTaskInput = z.infer<typeof editTaskSchema>;
export type CreateTaskInput = z.infer<typeof createTaskSchema>;