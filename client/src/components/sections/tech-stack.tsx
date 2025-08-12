import { techStack } from "@/lib/constants";

const TechStack = () => {
  return (
    <div className="mb-12">
      <h3 className="text-matrix-green font-mono mb-6 text-lg">$ cat tech_stack.txt</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 max-w-4xl mx-auto">
        {techStack.map((tech, index) => (
          <div 
            key={index}
            className="bg-cyber-light/50 backdrop-blur-sm rounded-lg p-3 border border-slate-700 hover:border-matrix-green transition-colors group"
          >
            <i className={`${tech.icon} text-2xl ${tech.color} group-hover:text-matrix-green transition-colors mb-2 block`}></i>
            <span className="text-xs font-mono">{tech.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TechStack;
