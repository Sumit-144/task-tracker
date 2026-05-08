import { useEffect, useState } from "react";
import { getProjectById } from "../../api/project";
import {
    getTasksByProject,
    createTaskApi,
    updateTaskApi,
    deleteTaskApi,
} from "../../api/tasks";
import { UpdateTaskInput } from "../../types/UpdateTaskInput";
import { Task } from "../../types/task";
import { set } from "zod";

interface Project {
    id: string;
    name: string;
    description?: string;
}


export const useProjectDetails = (projectId: string | undefined) => {
    const [project, setProject] = useState<Project | null>(null);
    const [tasks, setTasks] = useState<Task[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [nextCursor, setNextCursor] = useState<string | null>(null);
    const [hasNextPage, setHasNextPage] = useState(false);
    const [loadingMore, setLoadingMore] = useState(false);

    // Load more tasks for pagination
    const loadMoreTasks = async () => {
        if (!projectId || !hasNextPage || loadingMore) return;
        setLoadingMore(true);
        try{
            // Fetch new tasks
            const res = await getTasksByProject(projectId, nextCursor);

            // Append to existing tasks
            setTasks((prev) => [...prev, ...res.tasks.data]);

            // Update cursor and pagination state
            setNextCursor(res.tasks.pageInfo.nextCursor);
            setHasNextPage(!!res.tasks.pageInfo.hasNextPage);
        }catch(err: any){
            setError(err.response?.data?.message || "Failed to load more tasks");
        } finally {
            setLoadingMore(false);
        }
    }

    // 🟡 Fetch project + tasks
    const fetchProjectDetails = async () => {
        if (!projectId) return;

        try {
            setLoading(true);
            setError(null);

            const [projectRes, tasksRes] = await Promise.all([
                getProjectById(projectId),
                getTasksByProject(projectId),
            ]);

            setProject(projectRes.data || projectRes);
            setTasks(tasksRes.tasks.data);
            setNextCursor(tasksRes.tasks.pageInfo.nextCursor);
            setHasNextPage(!!tasksRes.tasks.pageInfo.hasNextPage);
        } catch (err: any) {
            setError(err.response?.data?.message || "Failed to load project");
        } finally {
            setLoading(false);
        }
    };

    // 🟢 Create Task
    const createTask = async (data: { title: string }) => {
        try {
            const res = await createTaskApi(projectId, data);

            const newTask = res;

            setTasks((prev) => [...prev, newTask]);
        } catch (err: any) {
            setError(err.response?.data?.message || "Failed to create task");
        }
    };

    // ✏️ Update Task
    const updateTask = async (id: string, data: UpdateTaskInput) => {
        try {
            const res = await updateTaskApi(id, data);
            const updatedTask = res.editedTask;

            setTasks((prev) =>
                prev.map((task) =>
                    task.id === id ? updatedTask : task
                )
            );
        } catch (err: any) {
            setError(err.response?.data?.message || "Failed to update task");
        }
    };

    // ❌ Delete Task
    const deleteTask = async (taskId: string) => {
        try {
            await deleteTaskApi(taskId);
            setTasks((prev) => prev.filter((task) => task.id !== taskId));
        } catch (err: any) {
            setError(err.response?.data?.message || "Failed to delete task");
        }
    };

    // 🔄 Auto fetch on mount
    useEffect(() => {
        fetchProjectDetails();
    }, [projectId]);

    return {
        project,
        tasks,
        loading,
        error,
        createTask,
        updateTask,
        deleteTask,
        loadMoreTasks,
        nextCursor,
        hasNextPage,
        loadingMore,
        refetch: fetchProjectDetails,
    };
};