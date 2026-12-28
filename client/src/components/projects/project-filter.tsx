import { Button } from "@/components/ui/button";

interface ProjectFilterProps {
  categories: { id: string; label: string }[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

const ProjectFilter = ({ categories, activeCategory, onCategoryChange }: ProjectFilterProps) => {
  return (
    <div className="mb-12">
      <div className="flex flex-wrap justify-center gap-2">
        {categories.map((category) => (
          <Button
            key={category.id}
            onClick={() => onCategoryChange(category.id)}
            variant={activeCategory === category.id ? "default" : "secondary"}
            className={
              "clip-tag font-mono text-xs tracking-widest transition-all " +
              (activeCategory === category.id
                ? "bg-matrix-green text-cyber-darker hover:bg-matrix-green/90 shadow-[0_0_18px_rgba(0,255,65,0.4)]"
                : "bg-cyber-light text-slate-300 border border-slate-700 hover:bg-matrix-green hover:text-cyber-darker")
            }
          >
            {category.label}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default ProjectFilter;
