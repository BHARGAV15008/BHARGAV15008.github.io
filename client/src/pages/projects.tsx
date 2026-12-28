import { useState } from "react";
import { projects } from "@/lib/constants";
import ProjectCard from "@/components/projects/project-card";
import ProjectFilter from "@/components/projects/project-filter";
import PageHeader from "@/components/layout/page-header";

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { id: "all", label: "ALL" },
    { id: "security", label: "SECURITY" },
    { id: "networking", label: "NETWORKING" },
    { id: "ai-ml", label: "AI/ML" },
    { id: "data-science", label: "DATA SCIENCE" },
    { id: "systems", label: "SYSTEMS" },
  ];

  const filteredProjects = activeCategory === "all"
    ? projects
    : projects.filter(project => project.category === activeCategory);

  return (
    <section className="py-20 pt-36 relative z-10">
      <div className="container mx-auto px-6">
        <PageHeader
          kicker="Repository Scan"
          title={<>PROJECTS <span className="text-neon-cyan text-glow-cyan">PORTFOLIO</span></>}
          description="A showcase of cybersecurity tools, AI/ML projects, and security research"
        />

        <ProjectFilter
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-12 font-mono text-slate-400">
            <p className="text-sm tracking-widest">[ NO RECORDS FOUND IN THIS SECTOR ]</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
