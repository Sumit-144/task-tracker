const ProjectCard = ({ project, onClick, onEdit, onDelete }) => {
  return (
    <div
      onClick={() => onClick(project.id)}
      className="group bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition cursor-pointer"
    >
      {/* Content */}
      <div>
        <h2 className="text-lg font-semibold text-gray-800 group-hover:text-blue-600 transition">
          {project.name}
        </h2>

        <p className="text-sm text-gray-500 mt-1 line-clamp-3">
          {project.description || 'No description provided'}
        </p>
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-2 mt-4 opacity-0 group-hover:opacity-100 transition">
        
        <button
          onClick={(e) => {
            e.stopPropagation();
            onEdit(project);
          }}
          className="text-xs px-3 py-1.5 rounded-md border border-gray-300 hover:bg-gray-100 transition"
        >
          Edit
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(project.id);
          }}
          className="text-xs px-3 py-1.5 rounded-md border border-red-300 text-red-600 hover:bg-red-50 transition"
        >
          Delete
        </button>
      </div>
    </div>
  );
};
export default ProjectCard;