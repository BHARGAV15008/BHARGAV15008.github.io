import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Project } from "@/lib/types";

interface ProjectCardProps {
  project: Project;
}

const ProjectCard = ({ project }: ProjectCardProps) => {
  const getCategoryConfig = (category: string) => {
    switch (category) {
      case "security":
        return { color: "bg-red-500/20 text-red-400", icon: "fas fa-bug", label: "SECURITY" };
      case "networking":
        return { color: "bg-blue-500/20 text-blue-400", icon: "fas fa-network-wired", label: "NETWORKING" };
      case "ai-ml":
        return { color: "bg-purple-500/20 text-purple-400", icon: "fas fa-brain", label: "AI/ML" };
      case "data-science":
        return { color: "bg-green-500/20 text-green-400", icon: "fas fa-chart-line", label: "DATA SCIENCE" };
      case "systems":
        return { color: "bg-yellow-500/20 text-yellow-400", icon: "fas fa-terminal", label: "SYSTEMS" };
      default:
        return { color: "bg-slate-500/20 text-slate-400", icon: "fas fa-code", label: "OTHER" };
    }
  };

  const categoryConfig = getCategoryConfig(project.category);

  return (
    <Card className="bg-cyber-light/50 backdrop-blur-sm border-slate-700 hover:border-matrix-green transition-all duration-300 group overflow-hidden">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className={`w-10 h-10 ${categoryConfig.color.replace('text-', 'bg-').replace('400', '500/20')} rounded-lg flex items-center justify-center`}>
              <i className={`${categoryConfig.icon} ${categoryConfig.color.split(' ')[1]}`}></i>
            </div>
            <div>
              <h3 className="font-semibold text-lg">{project.title}</h3>
              <p className="text-sm text-slate-400">{project.category.replace('-', '/')}</p>
            </div>
          </div>
          <Badge className={`${categoryConfig.color} text-xs font-mono`}>
            {categoryConfig.label}
          </Badge>
        </div>
        
        <p className="text-slate-300 mb-4">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.map((tech, index) => (
            <Badge key={index} variant="secondary" className="bg-blue-500/20 text-blue-400 text-xs font-mono">
              {tech}
            </Badge>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <div className="flex space-x-3">
            {project.githubUrl && (
              <a 
                href={project.githubUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-matrix-green hover:text-neon-cyan transition-colors"
              >
                <i className="fab fa-github"></i> Code
              </a>
            )}
            {project.demoUrl && (
              <a 
                href={project.demoUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-matrix-green hover:text-neon-cyan transition-colors"
              >
                <i className="fas fa-external-link-alt"></i> Demo
              </a>
            )}
          </div>
          <div className="flex items-center text-slate-400 text-sm">
            <i className="fas fa-star text-yellow-400 mr-1"></i>
            <span>{project.stars}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProjectCard;
