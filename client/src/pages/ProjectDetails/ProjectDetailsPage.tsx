import { useParams } from "react-router-dom";
import { useProjectDetails } from "./useProjectDetails";
import { useState } from "react";
import TaskForm from "../../components/task/TaskForm";
import TaskList from "../../components/task/TaskList";
import ProjectHeader from "../../components/project/ProjectHeader";
import type { Task } from "../../types/task";

const ProjectDetailsPage = () => {
  const { projectId } = useParams();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const {
    project,
    tasks,
    loading,
    error,
    createTask,
    updateTask,
    deleteTask,
    loadMoreTasks,
    hasNextPage,
    loadingMore
  } = useProjectDetails(projectId);

  const handleAddClick = () => {
    setEditingTask(null);
    setIsFormOpen(true);
  };

  const handleStatusChange = (id: string, status: Task["status"]) => {
    updateTask(id, { status });
  }

  const handleEditClick = (task: Task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  const handleSubmit = (data: Partial<Task>) => {
    if (editingTask) {
      updateTask(editingTask.id, data);
    } else {
      if (!data.title) return;
      createTask({
      title: data.title,
      ...(data.description && { description: data.description }),
      ...(data.priority && { priority: data.priority }),
      ...(data.dueDate && { dueDate: data.dueDate }),
    });
    }

    setIsFormOpen(false);
    setEditingTask(null);
  };

  const handleClose = () => {
    setIsFormOpen(false);
    setEditingTask(null);
  };

  if (loading) return <p className="p-6">Loading...</p>;
  if (error) return <p className="p-6 text-red-500">{error}</p>;

  return (
    <div className="p-6">
      {project ? (
        <ProjectHeader project={project} />
      ) : (
        <p>Loading project...</p> // Or return null
      )}

      {/* Add Task Button */}
      <button
        onClick={handleAddClick}
        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg shadow-sm transition cursor-pointer"
      >
        + Add Task
      </button>

      {/* Task Form */}
      {isFormOpen && (
        <TaskForm
          initialData={editingTask}
          onSubmit={handleSubmit}
          onClose={handleClose}
        />
      )}

      {/* Task List */}
      <TaskList
        tasks={tasks}
        onDelete={deleteTask}
        onStatusChange={handleStatusChange}
        onEdit={handleEditClick}
        loadMoreTasks={loadMoreTasks}
        hasNextPage={hasNextPage}
        loadingMore={loadingMore}
      />
    </div>
  );
};

export default ProjectDetailsPage;