import { Card, CardContent } from "@/components/ui/card";
import { skills, certifications } from "@/lib/constants";
import SkillProgress from "@/components/skills/skill-progress";
import CertificationCard from "@/components/skills/certification-card";

const Skills = () => {
  const programmingSkills = skills.filter(s => s.category === "programming");
  const securitySkills = skills.filter(s => s.category === "security");
  const aiMlSkills = skills.filter(s => s.category === "ai-ml");

  return (
    <section className="py-20 pt-32 relative z-10">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-matrix-green font-mono">$</span> Skills & Expertise
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Technical proficiencies across cybersecurity, networking, AI/ML, and data science
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Technical Skills */}
          <div>
            <h3 className="text-2xl font-semibold mb-8 text-matrix-green">Technical Skills</h3>
            
            <div className="space-y-6">
              {/* Programming Languages */}
              <Card className="bg-cyber-light/50 backdrop-blur-sm border-slate-700">
                <CardContent className="p-6">
                  <h4 className="font-semibold mb-4 flex items-center">
                    <i className="fas fa-code text-blue-400 mr-2"></i>
                    Programming Languages
                  </h4>
                  <div className="space-y-3">
                    {programmingSkills.map((skill, index) => (
                      <SkillProgress key={index} skill={skill} />
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Security Tools */}
              <Card className="bg-cyber-light/50 backdrop-blur-sm border-slate-700">
                <CardContent className="p-6">
                  <h4 className="font-semibold mb-4 flex items-center">
                    <i className="fas fa-shield-alt text-red-400 mr-2"></i>
                    Security Tools
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    {securitySkills.map((skill, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-matrix-green rounded-full"></div>
                        <span className="text-sm">{skill.name}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* AI/ML Technologies */}
              <Card className="bg-cyber-light/50 backdrop-blur-sm border-slate-700">
                <CardContent className="p-6">
                  <h4 className="font-semibold mb-4 flex items-center">
                    <i className="fas fa-brain text-purple-400 mr-2"></i>
                    AI/ML Technologies
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    {aiMlSkills.map((skill, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                        <span className="text-sm">{skill.name}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Certifications & Achievements */}
          <div>
            <h3 className="text-2xl font-semibold mb-8 text-matrix-green">Certifications & Achievements</h3>
            
            <div className="space-y-6">
              {/* Security Certifications */}
              <Card className="bg-cyber-light/50 backdrop-blur-sm border-slate-700">
                <CardContent className="p-6">
                  <h4 className="font-semibold mb-4 flex items-center">
                    <i className="fas fa-certificate text-yellow-400 mr-2"></i>
                    Security Certifications
                  </h4>
                  <div className="space-y-4">
                    {certifications.map((cert, index) => (
                      <CertificationCard key={index} certification={cert} />
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Platform Rankings */}
              <Card className="bg-cyber-light/50 backdrop-blur-sm border-slate-700">
                <CardContent className="p-6">
                  <h4 className="font-semibold mb-4 flex items-center">
                    <i className="fas fa-trophy text-yellow-400 mr-2"></i>
                    Platform Rankings
                  </h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-green-500/20 rounded flex items-center justify-center">
                          <i className="fas fa-flag text-green-400 text-sm"></i>
                        </div>
                        <div>
                          <div className="font-medium">TryHackMe</div>
                          <div className="text-sm text-slate-400">Top 1% Global Ranking</div>
                        </div>
                      </div>
                      <div className="text-matrix-green font-semibold">98,247 pts</div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-red-500/20 rounded flex items-center justify-center">
                          <i className="fas fa-cube text-red-400 text-sm"></i>
                        </div>
                        <div>
                          <div className="font-medium">HackTheBox</div>
                          <div className="text-sm text-slate-400">Pro Hacker Rank</div>
                        </div>
                      </div>
                      <div className="text-matrix-green font-semibold">47 Boxes</div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-blue-500/20 rounded flex items-center justify-center">
                          <i className="fas fa-chart-bar text-blue-400 text-sm"></i>
                        </div>
                        <div>
                          <div className="font-medium">Kaggle</div>
                          <div className="text-sm text-slate-400">Expert Level</div>
                        </div>
                      </div>
                      <div className="text-matrix-green font-semibold">Bronze Medal</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Bug Bounty Stats */}
              <Card className="bg-cyber-light/50 backdrop-blur-sm border-slate-700">
                <CardContent className="p-6">
                  <h4 className="font-semibold mb-4 flex items-center">
                    <i className="fas fa-bug text-red-400 mr-2"></i>
                    Bug Bounty Statistics
                  </h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-cyber-darker rounded-lg border border-slate-600">
                      <div className="text-2xl font-bold text-matrix-green mb-1">23</div>
                      <div className="text-sm text-slate-400">Valid Reports</div>
                    </div>
                    <div className="text-center p-3 bg-cyber-darker rounded-lg border border-slate-600">
                      <div className="text-2xl font-bold text-matrix-green mb-1">$12,450</div>
                      <div className="text-sm text-slate-400">Total Bounties</div>
                    </div>
                    <div className="text-center p-3 bg-cyber-darker rounded-lg border border-slate-600">
                      <div className="text-2xl font-bold text-matrix-green mb-1">7</div>
                      <div className="text-sm text-slate-400">Critical Vulns</div>
                    </div>
                    <div className="text-center p-3 bg-cyber-darker rounded-lg border border-slate-600">
                      <div className="text-2xl font-bold text-matrix-green mb-1">15</div>
                      <div className="text-sm text-slate-400">Programs</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
