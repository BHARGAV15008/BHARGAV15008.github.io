import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Project } from "@/lib/types";

interface ProjectCardProps {
  project: Project;
}

const ProjectCard = ({ project }: ProjectCardProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeShot, setActiveShot] = useState(0);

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
  const allShots = project.screenshots && project.screenshots.length > 0
    ? project.screenshots
    : project.imageUrl
      ? [project.imageUrl]
      : [];

  return (
    <>
      <div className="card-cyber clip-cyber p-6 group overflow-hidden relative flex flex-col">
        {/* hover corner glow */}
        <div className="absolute -top-10 -right-10 w-24 h-24 bg-matrix-green/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {project.imageUrl && (
          <button
            type="button"
            onClick={() => { setActiveShot(0); setIsOpen(true); }}
            className="mb-4 -mx-6 -mt-6 overflow-hidden border-b border-slate-800/80 bg-cyber-darker/80 relative block text-left"
          >
            <img
              src={project.imageUrl}
              alt={project.title}
              loading="lazy"
              className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-300"
            />
            {allShots.length > 1 && (
              <span className="absolute bottom-2 right-2 px-2 py-0.5 bg-cyber-darker/90 border border-matrix-green/40 text-matrix-green font-mono text-[10px] rounded">
                <i className="fas fa-images mr-1" />
                {allShots.length} screenshots
              </span>
            )}
          </button>
        )}

        <div className="flex items-start justify-between mb-4 relative">
          <div className="flex items-center space-x-3">
            <div className={`w-10 h-10 clip-cyber-sm border flex items-center justify-center shrink-0 ${categoryConfig.color}`}>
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
          <Badge className={`${categoryConfig.color} border text-[10px] font-mono tracking-wider shrink-0`}>
            {categoryConfig.label}
          </Badge>
        </div>

        <p className="text-slate-300 mb-4 text-sm leading-relaxed flex-1">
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
          <button
            type="button"
            onClick={() => { setActiveShot(0); setIsOpen(true); }}
            className="text-xs font-mono text-neon-cyan hover:text-matrix-green transition-colors"
          >
            ./details {allShots.length > 0 ? `[${allShots.length}]` : ""} →
          </button>
          {/* <div className="flex items-center text-slate-400 text-xs font-mono">
            <i className="fas fa-star text-yellow-400 mr-1.5"></i>
            <span>{project.stars}</span>
          </div> */}
        </div>
      </div>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="bg-cyber-dark border-matrix-green/40 text-slate-100 max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <div className="flex items-center gap-2 mb-1">
              <Badge className={`${categoryConfig.color} border text-[10px] font-mono tracking-wider`}>
                {categoryConfig.label}
              </Badge>
              <span className="text-xs font-mono text-slate-400">
                BHARGAV15008 // REPOSITORY_INSPECTOR
              </span>
            </div>
            <DialogTitle className="text-2xl font-hud text-matrix-green">
              {project.title}
            </DialogTitle>
            <DialogDescription className="text-slate-300 pt-1">
              {project.description}
            </DialogDescription>
          </DialogHeader>

          {allShots.length > 0 && (
            <div className="mt-3 space-y-3">
              <div className="rounded-lg overflow-hidden border border-slate-700 bg-cyber-darker">
                <img
                  src={allShots[activeShot] || allShots[0]}
                  alt={`${project.title} screenshot ${activeShot + 1}`}
                  className="w-full max-h-[380px] object-contain mx-auto"
                />
              </div>
              {allShots.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {allShots.map((shot, idx) => (
                    <button
                      key={shot}
                      type="button"
                      onClick={() => setActiveShot(idx)}
                      className={`shrink-0 rounded border overflow-hidden transition-all ${
                        activeShot === idx
                          ? "border-matrix-green ring-1 ring-matrix-green"
                          : "border-slate-700 opacity-70 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={shot}
                        alt={`Thumbnail ${idx + 1}`}
                        loading="lazy"
                        className="w-24 h-14 object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {project.details && (
            <div className="mt-4 p-4 rounded-lg bg-cyber-darker/80 border border-slate-800 text-sm text-slate-300 leading-relaxed whitespace-pre-line font-sans">
              {project.details}
            </div>
          )}

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.map((tech, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 bg-blue-500/10 text-blue-300 border border-blue-500/20 text-xs font-mono rounded"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800 flex flex-wrap gap-4 font-mono text-xs">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded bg-matrix-green text-cyber-dark font-semibold hover:bg-neon-cyan transition-colors"
              >
                <i className="fab fa-github mr-1.5"></i> View on GitHub
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded border border-neon-cyan text-neon-cyan hover:bg-neon-cyan hover:text-cyber-dark transition-colors"
              >
                <i className="fas fa-external-link-alt mr-1.5"></i> Live Demo
              </a>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ProjectCard;
