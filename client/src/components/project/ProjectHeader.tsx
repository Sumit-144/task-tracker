// Used in ProjectDetails page to show project name and description
interface Project {
  id: string;
  name: string;
  description?: string;
}

const ProjectHeader = ({ project }: { project: Project }) => {
  return (
    <div className="border-b pb-4 mb-6">
      <h1 className="text-2xl font-semibold">{project.name}</h1>
      {project.description && (
        <p className="text-gray-600 mt-2">{project.description}</p>
      )}
    </div>
  );
};

export default ProjectHeader;