import { techStack } from "@/lib/constants";

const TechStack = () => {
  return (
    <div className="mb-16">
      <div className="text-center mb-8">
        <p className="font-hud text-[11px] tracking-[0.5em] text-neon-cyan uppercase mb-2">
          // Armory
        </p>
        <h3 className="text-matrix-green font-mono text-lg text-glow-green">
          <span className="text-slate-500">$</span> cat tech_stack.txt
        </h3>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3 max-w-5xl mx-auto">
        {techStack.map((tech, index) => (
          <div
            key={index}
            className="card-cyber clip-cyber-sm p-3.5 text-center hover:-translate-y-1 transition-all group"
          >
            <i className={`${tech.icon} text-2xl ${tech.color} group-hover:text-matrix-green group-hover:drop-shadow-[0_0_10px_rgba(0,255,65,0.7)] transition-all mb-2 block`}></i>
            <span className="text-[11px] font-mono block truncate tracking-wide">{tech.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TechStack;
