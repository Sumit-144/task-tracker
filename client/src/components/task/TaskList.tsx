import TaskItem from "./TaskItem";
import type { Task } from "../../types/task";

interface Props {
  tasks: Task[];
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: Task["status"]) => void;
  onEdit: (task: Task) => void;
  loadMoreTasks: () => void;
  hasNextPage: boolean;
  loadingMore: boolean;
}

const TaskList = ({ tasks, onDelete, onStatusChange, onEdit, loadMoreTasks, hasNextPage, loadingMore }: Props) => {
  if (!tasks.length) {
    return (
      <div className="mt-6 text-center text-gray-500">
        No tasks yet. Create one to get started 🚀
      </div>
    );
  }


  return (
    <div className="mt-6 space-y-3">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onDelete={onDelete}
          onStatusChange={onStatusChange}
          onEdit={() => onEdit(task)}
        />
      ))}
      {hasNextPage && (
        <div className="flex justify-center mt-4">
          <button
            onClick={loadMoreTasks}
            disabled={loadingMore}
            className="px-4 py-2 text-sm rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            {loadingMore ? "Loading..." : "Load More"}
          </button>
        </div>
      )}
    </div>
  );
};

export default TaskList;