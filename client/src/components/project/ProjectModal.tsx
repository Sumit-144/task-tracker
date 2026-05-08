import { useEffect, useState } from 'react';
import { createProjectSchema } from '../../schemas/projectSchema';
import type { Project } from '../../types/project';
import { ZodError } from 'zod';


interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: { name: string; description?: string }) => void;
  initialData?: Project | null;
  submitting?: boolean;
}

const ProjectModal = ({ isOpen, onClose, onSubmit, initialData, submitting }: ProjectModalProps) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
  });

  const [error, setError] = useState<{ name?: string, description?: string, form?: string }>({});

  useEffect(() => {
    if (!isOpen) return;
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        description: initialData.description || '',
      });
    } else {
      setFormData({ name: '', description: '' });
    }
    setError({}); 
  }, [initialData]);


  if (!isOpen) return null;


  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));

    setError(prev => ({
      ...prev,
      [name]: '',
    }));
  };

  const validate = () => {
    try {
      createProjectSchema.parse(formData);
      setError({});
      return true;
    } catch (err: any) {
      if (err instanceof ZodError) {
        const fieldErrors: Record<string, string> = {};
        err.issues.forEach(issue => {
          const field = issue.path[0] as string;
          fieldErrors[field] = issue.message;
        });
        setError(fieldErrors);
      } else {
        console.error(err);
        setError({
          form: 'Something went wrong. Please try again.',
        });
      }
      return false;
    }
  };


  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validate()) return;
    onSubmit(
      { name: formData.name, description: formData.description || undefined }
    );
    setFormData({ name: '', description: '' });
    setError({});
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-6 animate-in fade-in zoom-in-95">

        <h2 className="text-2xl font-semibold mb-5 text-gray-800">
          {initialData ? 'Edit Project' : 'Create Project'}
        </h2>

        {error.form && (
          <div className="bg-red-100 text-red-600 px-3 py-2 rounded text-sm">
            {error.form}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

          <div>
            <input
              type="text"
              name="name"
              placeholder="Project name"
              value={formData.name}
              onChange={handleChange}
              className={`w-full border p-2.5 rounded-lg transition outline-none ${error.name
                ? 'border-red-500 focus:ring-red-200'
                : 'border-gray-300 focus:border-blue-500 focus:ring-blue-200'
                }`}
            />
            {error.name && <p className="text-red-500 text-sm">{error.name}</p>}
          </div>

          <div>
            <textarea
              name="description"
              placeholder="Description (optional)"
              value={formData.description}
              onChange={handleChange}
              rows={3}
              className={`w-full border p-2.5 rounded-lg transition outline-none ${error.description
                ? 'border-red-500 focus:ring-red-200'
                : 'border-gray-300 focus:border-blue-500 focus:ring-blue-200'
                }`}
            />
            {error.description && <p className="text-red-500 text-sm">{error.description}</p>}
          </div>

          <div className="flex justify-end gap-2 mt-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100 transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={submitting}
              className={`px-4 py-2 rounded-lg text-white transition 
                ${submitting
                  ? 'bg-blue-300 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-700'
                }`}
            >
              {submitting
                ? initialData ? 'Updating...' : 'Creating...'
                : initialData ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProjectModal;