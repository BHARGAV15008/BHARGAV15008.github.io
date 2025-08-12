import { Skill } from "@/lib/types";

interface SkillProgressProps {
  skill: Skill;
}

const SkillProgress = ({ skill }: SkillProgressProps) => {
  return (
    <div className="flex items-center justify-between">
      <span>{skill.name}</span>
      <div className="flex items-center space-x-2">
        <div className="w-32 bg-slate-700 rounded-full h-2">
          <div 
            className="bg-matrix-green h-2 rounded-full transition-all duration-1000"
            style={{ width: `${skill.level}%` }}
          ></div>
        </div>
        <span className="text-sm text-slate-400">{skill.level}%</span>
      </div>
    </div>
  );
};

export default SkillProgress;
