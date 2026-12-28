import { skills, certifications } from "@/lib/constants";
import SkillProgress from "@/components/skills/skill-progress";
import CertificationCard from "@/components/skills/certification-card";
import PageHeader from "@/components/layout/page-header";

const RANKINGS = [
  {
    icon: "fa-flag",
    color: "text-green-400",
    bg: "bg-green-500/20 border-green-500/30",
    name: "TryHackMe",
    sub: "Top 1% Global Ranking",
    value: "98,247 pts",
  },
  {
    icon: "fa-cube",
    color: "text-red-400",
    bg: "bg-red-500/20 border-red-500/30",
    name: "HackTheBox",
    sub: "Pro Hacker Rank",
    value: "47 Boxes",
  },
  {
    icon: "fa-chart-bar",
    color: "text-blue-400",
    bg: "bg-blue-500/20 border-blue-500/30",
    name: "Kaggle",
    sub: "Expert Level",
    value: "Bronze Medal",
  },
];

const BOUNTY_STATS = [
  { value: "23", label: "Valid Reports" },
  { value: "$12,450", label: "Total Bounties" },
  { value: "7", label: "Critical Vulns" },
  { value: "15", label: "Programs" },
];

const Skills = () => {
  const programmingSkills = skills.filter(s => s.category === "programming");
  const securitySkills = skills.filter(s => s.category === "security");
  const aiMlSkills = skills.filter(s => s.category === "ai-ml");

  return (
    <section className="py-20 pt-36 relative z-10">
      <div className="container mx-auto px-6">
        <PageHeader
          kicker="Capability Matrix"
          title={<>SKILLS <span className="text-neon-cyan text-glow-cyan">& EXPERTISE</span></>}
          description="Technical proficiencies across cybersecurity, networking, AI/ML, and data science"
        />

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Technical Skills */}
          <div>
            <h3 className="font-hud text-sm tracking-[0.3em] text-matrix-green text-glow-green mb-6 uppercase flex items-center gap-2">
              <span className="w-2 h-2 bg-matrix-green animate-pulse" />
              // Technical Skills
            </h3>

            <div className="space-y-5">
              {/* Programming Languages */}
              <div className="card-cyber clip-cyber p-6">
                <h4 className="font-semibold font-hud tracking-wide mb-4 flex items-center text-slate-200">
                  <i className="fas fa-code text-blue-400 mr-2.5"></i>
                  Programming Languages
                </h4>
                <div className="space-y-4">
                  {programmingSkills.map((skill, index) => (
                    <SkillProgress key={index} skill={skill} />
                  ))}
                </div>
              </div>

              {/* Security Tools */}
              <div className="card-cyber clip-cyber p-6">
                <h4 className="font-semibold font-hud tracking-wide mb-4 flex items-center text-slate-200">
                  <i className="fas fa-shield-alt text-red-400 mr-2.5"></i>
                  Security Tools
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  {securitySkills.map((skill, index) => (
                    <div key={index} className="flex items-center space-x-2 font-mono text-sm text-slate-300">
                      <div className="w-1.5 h-1.5 bg-matrix-green rounded-full shadow-[0_0_6px_rgba(0,255,65,0.8)]"></div>
                      <span>{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* AI/ML Technologies */}
              <div className="card-cyber clip-cyber p-6">
                <h4 className="font-semibold font-hud tracking-wide mb-4 flex items-center text-slate-200">
                  <i className="fas fa-brain text-purple-400 mr-2.5"></i>
                  AI/ML Technologies
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  {aiMlSkills.map((skill, index) => (
                    <div key={index} className="flex items-center space-x-2 font-mono text-sm text-slate-300">
                      <div className="w-1.5 h-1.5 bg-purple-400 rounded-full shadow-[0_0_6px_rgba(192,132,252,0.8)]"></div>
                      <span>{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Certifications & Achievements */}
          <div>
            <h3 className="font-hud text-sm tracking-[0.3em] text-neon-cyan text-glow-cyan mb-6 uppercase flex items-center gap-2">
              <span className="w-2 h-2 bg-neon-cyan animate-pulse" />
              // Certifications & Achievements
            </h3>

            <div className="space-y-5">
              {/* Security Certifications */}
              <div className="card-cyber clip-cyber p-6">
                <h4 className="font-semibold font-hud tracking-wide mb-4 flex items-center text-slate-200">
                  <i className="fas fa-certificate text-yellow-400 mr-2.5"></i>
                  Security Certifications
                </h4>
                <div className="space-y-3">
                  {certifications.map((cert, index) => (
                    <CertificationCard key={index} certification={cert} />
                  ))}
                </div>
              </div>

              {/* Platform Rankings */}
              <div className="card-cyber clip-cyber p-6">
                <h4 className="font-semibold font-hud tracking-wide mb-4 flex items-center text-slate-200">
                  <i className="fas fa-trophy text-yellow-400 mr-2.5"></i>
                  Platform Rankings
                </h4>
                <div className="space-y-4">
                  {RANKINGS.map((rank) => (
                    <div key={rank.name} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`w-9 h-9 clip-cyber-sm border flex items-center justify-center ${rank.bg}`}>
                          <i className={`fas ${rank.icon} ${rank.color} text-sm`}></i>
                        </div>
                        <div>
                          <div className="font-medium font-hud tracking-wide">{rank.name}</div>
                          <div className="text-xs text-slate-400">{rank.sub}</div>
                        </div>
                      </div>
                      <div className="text-matrix-green font-hud font-semibold text-sm text-glow-green">
                        {rank.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bug Bounty Stats */}
              <div className="card-cyber clip-cyber p-6">
                <h4 className="font-semibold font-hud tracking-wide mb-4 flex items-center text-slate-200">
                  <i className="fas fa-bug text-red-400 mr-2.5"></i>
                  Bug Bounty Statistics
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  {BOUNTY_STATS.map((stat) => (
                    <div
                      key={stat.label}
                      className="text-center p-4 bg-cyber-darker clip-cyber-sm border border-slate-800 hover:border-matrix-green/40 transition-colors"
                    >
                      <div className="text-2xl font-bold font-hud text-matrix-green text-glow-green mb-1">
                        {stat.value}
                      </div>
                      <div className="text-[11px] font-mono text-slate-400 tracking-wider uppercase">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
