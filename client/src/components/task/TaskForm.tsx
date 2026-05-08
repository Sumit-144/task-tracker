import { useState, useEffect } from "react";
import { Task } from "../../types/task";
import { createTaskSchema } from "../../schemas/taskSchema";
import { ZodError } from 'zod';
import { fi } from "zod/v4/locales";

interface Props {
  initialData?: Task | null;
  onSubmit: (data: Partial<Task>) => void;
  onClose: () => void;
}

const TaskForm = ({ initialData, onSubmit, onClose }: Props) => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "",
    dueDate: "",
  });
  const [error, setError] = useState<{ title?: string, description?: string,priority?: string, dueDate?: string, form?: string }>({});

  useEffect(() => {
    if (initialData) {
      setForm({
        title: initialData.title || "",
        description: initialData.description || "",
        priority: initialData.priority || "",
        dueDate: initialData.dueDate
          ? initialData.dueDate.split("T")[0]
          : "",
      });
    }
  }, [initialData]);

  const handleChange = (e: any) => {
    // Clear field-specific error on change
    setError((prev) => ({
      ...prev,
      [e.target.name]: undefined,
    }));

    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const validate = () => {
    try {
      createTaskSchema.parse(form);
      return true;
    } catch (err: any) {
      if (err instanceof ZodError) {
        const fieldErrors: Record<string, string> = {};
        err.issues.forEach(issue => {
          const field = issue.path[0] as string;
          fieldErrors[field] = issue.message;
        })
        setError(fieldErrors);
      } else {
        console.error(err);
        setError({ form: "Something went wrong. Try again!" });
      }
      return false;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    const payload: Record<string, any> = {};

    // For edit mode, only send changed fields
    if (initialData) {
      if (form.title !== (initialData.title || "")) payload.title = form.title;
      if (form.description !== (initialData.description || "")) payload.description = form.description;
      if (form.priority !== (initialData.priority || "")) payload.priority = form.priority;
      if (form.dueDate !== (initialData.dueDate?.split("T")[0] || "")) payload.dueDate = form.dueDate;

      // Nothing changed — no need to hit the server
      if (Object.keys(payload).length === 0) {
        onClose();
        return;
      }
    } else {
      // Create mode — include all non-empty fields
      payload.title = form.title;
      if (form.description) payload.description = form.description;
      if (form.priority) payload.priority = form.priority;
      if (form.dueDate) payload.dueDate = form.dueDate;
    }

    onSubmit(payload);

  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white border border-gray-200 rounded-2xl shadow-md p-6">

        {/* Header */}
        <div className="mb-5">
          <h2 className="text-lg font-semibold text-gray-800">
            {initialData ? "Edit Task" : "Create New Task"}
          </h2>
          <p className="text-sm text-gray-500">
            Add details for your task below
          </p>
        </div>
        {error.form && (
          <div className="bg-red-100 text-red-600 px-3 py-2 rounded text-sm">
            {error.form}
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Title */}
          <div>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Task title..."
              className={`w-full border p-2.5 rounded-lg transition outline-none ${error.title ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:border-blue-500 focus:ring-blue-200' }`}
            />
            {error.title && <p className="text-red-500 text-sm">{error.title}</p>}
          </div>

          {/* Description */}
          <div>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Write a short description..."
              className={`w-full border rounded-lg px-3 py-2 h-24 resize-none outline-none ${error.description ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:border-blue-500 focus:ring-blue-200'}`}
            />
            {error.description && <p className="text-red-500 text-sm">{error.description}</p>}
          </div>

          {/* Meta Row */}
          <div className="flex gap-3">

            {/* Priority */}
            <div className="flex-1 flex flex-col">
              <select
                name="priority"
                value={form.priority}
                onChange={handleChange}
                className={`border rounded-lg px-3 py-2 ${
                  error.priority
                    ? 'border-red-500 focus:ring-red-200'
                    : 'border-gray-300 focus:border-blue-500 focus:ring-blue-200'
                }`}
              >
                <option value="">Priority</option>
                <option value="LOW">🟢 Low</option>
                <option value="MEDIUM">🟡 Medium</option>
                <option value="HIGH">🔴 High</option>
              </select>

              {error.priority && (
                <p className="text-red-500 text-sm mt-1">{error.priority}</p>
              )}
            </div>

            {/* Due Date */}
            <div className="flex-1 flex flex-col">
              <input
                type="date"
                name="dueDate"
                value={form.dueDate}
                onChange={handleChange}
                className={`border rounded-lg px-3 py-2 ${
                  error.dueDate
                    ? 'border-red-500 focus:ring-red-200'
                    : 'border-gray-300 focus:border-blue-500 focus:ring-blue-200'
                }`}
              />

              {error.dueDate && (
                <p className="text-red-500 text-sm mt-1">{error.dueDate}</p>
              )}
            </div>

          </div>

          {/* Actions */}
          <div className="flex justify-between items-center pt-3 border-t">

            <button
              type="button"
              onClick={onClose}
              className="text-sm text-gray-500 hover:text-gray-700 cursor-pointer"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="bg-blue-600 text-white px-5 py-2 rounded-lg shadow hover:bg-blue-700 transition cursor-pointer"
            >
              {initialData ? "Update Task" : "Create Task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskForm;