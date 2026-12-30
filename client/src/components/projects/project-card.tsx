import { Badge } from "@/components/ui/badge";
import { Project } from "@/lib/types";

interface ProjectCardProps {
  project: Project;
}

const ProjectCard = ({ project }: ProjectCardProps) => {
  const getCategoryConfig = (category: string) => {
    switch (category) {
      case "security":
        return { color: "bg-red-500/20 text-red-400 border-red-500/30", icon: "fas fa-bug", label: "SECURITY" };
      case "networking":
        return { color: "bg-blue-500/20 text-blue-400 border-blue-500/30", icon: "fas fa-network-wired", label: "NETWORKING" };
      case "ai-ml":
        return { color: "bg-purple-500/20 text-purple-400 border-purple-500/30", icon: "fas fa-brain", label: "AI/ML" };
      case "data-science":
        return { color: "bg-green-500/20 text-green-400 border-green-500/30", icon: "fas fa-chart-line", label: "DATA SCIENCE" };
      case "systems":
        return { color: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30", icon: "fas fa-terminal", label: "SYSTEMS" };
      default:
        return { color: "bg-slate-500/20 text-slate-400 border-slate-500/30", icon: "fas fa-code", label: "OTHER" };
    }
  };

  const categoryConfig = getCategoryConfig(project.category);

  return (
    <div className="card-cyber clip-cyber p-6 group overflow-hidden relative">
      {/* hover corner glow */}
      <div className="absolute -top-10 -right-10 w-24 h-24 bg-matrix-green/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {project.imageUrl && (
        <div className="mb-4 -mx-6 -mt-6 overflow-hidden border-b border-slate-800/80 bg-cyber-darker/80">
          <img
            src={project.imageUrl}
            alt={project.title}
            loading="lazy"
            className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}

      <div className="flex items-start justify-between mb-4 relative">
        <div className="flex items-center space-x-3">
          <div className={`w-10 h-10 clip-cyber-sm border flex items-center justify-center ${categoryConfig.color}`}>
            <i className={`${categoryConfig.icon}`}></i>
          </div>
          <div>
            <h3 className="font-semibold text-lg font-hud tracking-wide group-hover:text-matrix-green transition-colors">
              {project.title}
            </h3>
            <p className="text-[10px] font-mono text-slate-500 tracking-widest uppercase">
              /{project.category.replace('-', '/')}
            </p>
          </div>
        </div>
        <Badge className={`${categoryConfig.color} border text-[10px] font-mono tracking-wider`}>
          {categoryConfig.label}
        </Badge>
      </div>

      <p className="text-slate-300 mb-4 text-sm leading-relaxed">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-1.5 mb-5">
        {project.technologies.map((tech, index) => (
          <span
            key={index}
            className="px-2 py-0.5 clip-cyber-sm bg-blue-500/10 text-blue-300 border border-blue-500/20 text-[10px] font-mono tracking-wider"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-slate-800/80">
        <div className="flex space-x-4 font-mono text-xs">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-matrix-green hover:text-neon-cyan hover:drop-shadow-[0_0_6px_rgba(0,255,65,0.8)] transition-all"
            >
              <i className="fab fa-github mr-1"></i> src
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-matrix-green hover:text-neon-cyan hover:drop-shadow-[0_0_6px_rgba(0,255,65,0.8)] transition-all"
            >
              <i className="fas fa-external-link-alt mr-1"></i> demo
            </a>
          )}
        </div>
        {/* <div className="flex items-center text-slate-400 text-xs font-mono">
          <i className="fas fa-star text-yellow-400 mr-1.5"></i>
          <span>{project.stars}</span>
        </div> */}
      </div>
    </div>
  );
};

export default ProjectCard;
