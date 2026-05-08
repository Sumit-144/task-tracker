import {z} from 'zod';

const startOfToday = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
};

// Shared building block for both create and update
const titleField = z.string().min(2, 'Task title must be at least 2 characters').max(100, 'Task title must be less than 100 characters');
const descriptionField = z.string().max(200, 'Description must be less than 200 characters').optional();
const priorityField = z.preprocess(
  (val) => val === "" ? undefined : val,
  z.enum(['LOW', 'MEDIUM', 'HIGH']).optional()
);
const dueDateField = z.preprocess(
  (val) => val === "" ? undefined : val,
  z.string()
    .refine(
      (date) => {
        if (!date) return true;
        const selected = new Date(date);
        return selected >= startOfToday();
      },
      "Due date cannot be in the past"
    )
    .optional()
);



export const createTaskSchema = z.object({
  title: titleField,
  description: descriptionField,
  priority: priorityField,
  dueDate: dueDateField
});