import { Skill } from "@/lib/types";

interface SkillProgressProps {
  skill: Skill;
}

const SkillProgress = ({ skill }: SkillProgressProps) => {
  return (
    <div className="group">
      <div className="flex items-center justify-between mb-1.5">
        <span className="font-mono text-sm text-slate-300 group-hover:text-matrix-green transition-colors">
          {skill.name}
        </span>
        <span className="font-hud text-xs text-neon-cyan tracking-wider text-glow-cyan">
          {skill.level}%
        </span>
      </div>
      <div className="h-1.5 bg-cyber-light/80 overflow-hidden clip-cyber-sm relative">
        <div
          className="h-full bg-gradient-to-r from-matrix-green to-neon-cyan transition-all duration-1000 shadow-[0_0_12px_rgba(0,255,65,0.6)] relative"
          style={{ width: `${skill.level}%` }}
        >
          {/* animated scan highlight */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse" />
        </div>
      </div>
    </div>
  );
};

export default SkillProgress;
