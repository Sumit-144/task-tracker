import type { Task } from "../../types/task";

interface Props {
  task: Task;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: Task["status"]) => void;
  onEdit: () => void;
}

const priorityColors = {
  LOW: "bg-green-100 text-green-700",
  MEDIUM: "bg-yellow-100 text-yellow-700",
  HIGH: "bg-red-100 text-red-700",
};

const statusColors = {
  TODO: "bg-gray-100 text-gray-700",
  IN_PROGRESS: "bg-blue-100 text-blue-700",
  DONE: "bg-green-100 text-green-700",
};

const TaskItem = ({ task, onDelete, onStatusChange, onEdit }: Props) => {
  return (
    <div className="group bg-white border border-gray-200 rounded-2xl p-4 shadow-sm hover:shadow-md transition">

      {/* Top Row */}
      <div className="flex justify-between items-start gap-3">

        {/* Left */}
        <div>
          <h3 className="font-semibold text-gray-800 group-hover:text-blue-600 transition">
            {task.title}
          </h3>

          {task.description && (
            <p className="text-sm text-gray-500 mt-1 line-clamp-2">
              {task.description}
            </p>
          )}
        </div>

        {/* Actions (hidden until hover) */}
        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition">
          <button
            onClick={onEdit}
            className="text-xs px-3 py-1.5 rounded-md border border-gray-300 hover:bg-gray-100"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="text-xs px-3 py-1.5 rounded-md border border-red-300 text-red-600 hover:bg-red-50"
          >
            Delete
          </button>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="flex items-center justify-between mt-4">

        {/* Meta */}
        <div className="flex items-center gap-3 text-sm">

          {task.priority && (
            <span
              className={`px-2.5 py-1 rounded-full text-xs font-medium ${priorityColors[task.priority]}`}
            >
              {task.priority}
            </span>
          )}

          {task.dueDate && (
            <span className="text-gray-500">
              📅 {new Date(task.dueDate).toLocaleDateString()}
            </span>
          )}
        </div>

        {/* Status */}
        <select
          value={task.status}
          onChange={(e) =>
            onStatusChange(task.id, e.target.value as Task["status"])
          }
          className={`text-xs px-2.5 py-1 rounded-md border outline-none ${statusColors[task.status]} hover:shadow-sm`}
        >
          <option value="TODO">Todo</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="DONE">Done</option>
        </select>
      </div>
    </div>
  );
};

export default TaskItem;