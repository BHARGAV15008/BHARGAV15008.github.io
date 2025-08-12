import { Button } from "@/components/ui/button";

interface ProjectFilterProps {
  categories: { id: string; label: string }[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

const ProjectFilter = ({ categories, activeCategory, onCategoryChange }: ProjectFilterProps) => {
  return (
    <div className="mb-12">
      <div className="flex flex-wrap justify-center gap-4">
        {categories.map((category) => (
          <Button
            key={category.id}
            onClick={() => onCategoryChange(category.id)}
            variant={activeCategory === category.id ? "default" : "secondary"}
            className={
              activeCategory === category.id
                ? "bg-matrix-green text-cyber-dark hover:bg-matrix-green/90"
                : "bg-cyber-light text-slate-300 hover:bg-matrix-green hover:text-cyber-dark"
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
