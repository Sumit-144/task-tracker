import { useEffect, useState } from 'react';
import { getProjects } from '../api/project';
import { useNavigate } from 'react-router-dom';
import ProjectModal from '../components/project/ProjectModal';
import ProjectCard from '../components/project/ProjectCard';
import type { Project } from '../types/project';
import type { Pagination } from '../types/pagination';
import { createProject, updateProject, deleteProject } from '../api/project';

const Dashboard = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [page, setPage] = useState(1);
  const [limit] = useState(6);
  const [pagination, setPagination] = useState<Pagination | null>(null)

  const navigate = useNavigate();

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        const data = await getProjects(page, limit);
        setProjects(data.data || []);
        setPagination(data.pagination);
      } catch (err: any) {
        setError(err.response?.data?.message || 'Failed to load projects');
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, [page]);

  const handleProjectClick = (id: string) => {
    navigate(`/projects/${id}`);
  };


  const handleClose = () => {
    setIsModalOpen(false);
    setEditingProject(null);
  };

  const handleSubmit = async (data: { name: string }) => {
    try {
      setSubmitting(true);
      if (editingProject) {
        // Update Project logic here
        const res = await updateProject(editingProject.id, data);
        setProjects((prev) => prev.map((p) => p.id === editingProject.id ? res.project : p));
      } else {
        // Create Project logic here
        const res = await createProject(data);
        setProjects((prev) => [res.project, ...prev]);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to create/update project');
    } finally {
      setIsModalOpen(false);
      setEditingProject(null);
      setSubmitting(false);
    }
  };

  const handleEdit = (project: Project) => {
    setEditingProject(project);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    const confirmDelete = window.confirm('Delete this project?');
    if (!confirmDelete) return;

    try {
      await deleteProject(id);

      setProjects(prev => prev.filter(p => p.id !== id));
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to delete project');
    }
  };


  // ---------------- UI ----------------

  if (loading) return <p className="p-4">Loading projects...</p>;

  if (error) return <p className="p-4 text-red-500">{error}</p>;

  return (
    <>
      <div className="min-h-screen bg-gray-50 px-6 py-6">

        {/* Header */}
        <div className="mb-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-semibold text-gray-800">
              Dashboard
            </h1>
            <p className="text-sm text-gray-500">
              Manage your projects and tasks
            </p>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg shadow-sm transition"
          >
            + New Project
          </button>
        </div>

        {/* Content */}
        <div>

          {loading && (
            <div className="bg-white p-6 rounded-xl shadow-sm text-gray-500">
              Loading projects...
            </div>
          )}

          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-xl">
              {error}
            </div>
          )}

          {!loading && !error && projects.length === 0 && (
            <div className="bg-white p-10 rounded-xl shadow-sm text-center">
              <h2 className="text-lg font-medium text-gray-700 mb-2">
                No projects yet
              </h2>
              <p className="text-gray-500 mb-4">
                Start by creating your first project
              </p>
              <button
                onClick={() => setIsModalOpen(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
              >
                Create Project
              </button>
            </div>
          )}

          {!loading && !error && projects.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {projects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onClick={handleProjectClick}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}

          {pagination && (
            <div className="flex items-center justify-center gap-4 mt-6">
              
              <button
                onClick={() => setPage((p) => Math.max(p - 1, 1))}
                disabled={page === 1}
                className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
              >
                Prev
              </button>

              <span className="text-gray-700">
                Page {pagination.page} of {pagination.totalPages}
              </span>

              <button
                onClick={() =>
                  setPage((p) =>
                    p < pagination.totalPages ? p + 1 : p
                  )
                }
                disabled={page === pagination.totalPages}
                className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>

      <ProjectModal
        isOpen={isModalOpen}
        onClose={handleClose}
        onSubmit={handleSubmit}
        initialData={editingProject}
        submitting={submitting}
      />
    </>
  );
};

export default Dashboard;