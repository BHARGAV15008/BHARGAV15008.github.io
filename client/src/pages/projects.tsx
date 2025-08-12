import { useState } from "react";
import { projects } from "@/lib/constants";
import ProjectCard from "@/components/projects/project-card";
import ProjectFilter from "@/components/projects/project-filter";

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { id: "all", label: "All" },
    { id: "security", label: "Security" },
    { id: "networking", label: "Networking" },
    { id: "ai-ml", label: "AI/ML" },
    { id: "data-science", label: "Data Science" },
    { id: "systems", label: "Systems" }
  ];

  const filteredProjects = activeCategory === "all" 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

  return (
    <section className="py-20 pt-32 relative z-10">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-matrix-green font-mono">$</span> Projects Portfolio
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            A showcase of cybersecurity tools, AI/ML projects, and security research
          </p>
        </div>

        <ProjectFilter
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-400 text-lg">No projects found in this category.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
