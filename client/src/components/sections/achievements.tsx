const Achievements = () => {
  return (
    <section className="py-20 bg-cyber-light/10 relative z-10">
      <div className="container mx-auto px-6">
        {/* Professional Stats Dashboard */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="group bg-cyber-light/20 border border-slate-700 rounded-lg p-6 hover:border-matrix-green transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <i className="fas fa-bug text-2xl text-red-400"></i>
              <span className="text-xs text-slate-500 font-mono">VULNERABILITIES</span>
            </div>
            <div className="text-3xl font-bold text-matrix-green mb-1 group-hover:text-neon-cyan transition-colors">
              1,247
            </div>
            <div className="text-slate-400 text-sm">Critical & High Severity</div>
            <div className="mt-2 text-xs text-green-400">+127 this month</div>
          </div>
          
          <div className="group bg-cyber-light/20 border border-slate-700 rounded-lg p-6 hover:border-matrix-green transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <i className="fas fa-dollar-sign text-2xl text-yellow-400"></i>
              <span className="text-xs text-slate-500 font-mono">BUG BOUNTY</span>
            </div>
            <div className="text-3xl font-bold text-matrix-green mb-1 group-hover:text-neon-cyan transition-colors">
              $127K+
            </div>
            <div className="text-slate-400 text-sm">Total Earnings</div>
            <div className="mt-2 text-xs text-green-400">Hall of Fame: 12 companies</div>
          </div>
          
          <div className="group bg-cyber-light/20 border border-slate-700 rounded-lg p-6 hover:border-matrix-green transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <i className="fas fa-shield-virus text-2xl text-purple-400"></i>
              <span className="text-xs text-slate-500 font-mono">CVE RESEARCH</span>
            </div>
            <div className="text-3xl font-bold text-matrix-green mb-1 group-hover:text-neon-cyan transition-colors">
              23
            </div>
            <div className="text-slate-400 text-sm">CVEs Published</div>
            <div className="mt-2 text-xs text-green-400">8.9+ CVSS Average</div>
          </div>
          
          <div className="group bg-cyber-light/20 border border-slate-700 rounded-lg p-6 hover:border-matrix-green transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <i className="fas fa-brain text-2xl text-blue-400"></i>
              <span className="text-xs text-slate-500 font-mono">AI MODELS</span>
            </div>
            <div className="text-3xl font-bold text-matrix-green mb-1 group-hover:text-neon-cyan transition-colors">
              99.7%
            </div>
            <div className="text-slate-400 text-sm">Detection Accuracy</div>
            <div className="mt-2 text-xs text-green-400">Enterprise Production</div>
          </div>
        </div>
        
        {/* Achievement Highlights */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-gradient-to-r from-red-500/10 to-purple-500/10 border border-red-500/30 rounded-lg p-6">
            <div className="flex items-center mb-3">
              <i className="fas fa-trophy text-2xl text-yellow-400 mr-3"></i>
              <h3 className="font-semibold">Top Researcher</h3>
            </div>
            <p className="text-slate-300 text-sm mb-2">
              Ranked #7 globally on HackerOne with 98% signal rating
            </p>
            <div className="flex justify-between text-xs text-slate-400">
              <span>2024 Achievement</span>
              <span className="text-yellow-400">GOLD STATUS</span>
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/30 rounded-lg p-6">
            <div className="flex items-center mb-3">
              <i className="fas fa-code text-2xl text-blue-400 mr-3"></i>
              <h3 className="font-semibold">Open Source Impact</h3>
            </div>
            <p className="text-slate-300 text-sm mb-2">
              5K+ GitHub stars across security tools and ML frameworks
            </p>
            <div className="flex justify-between text-xs text-slate-400">
              <span>Community Leader</span>
              <span className="text-blue-400">MAINTAINER</span>
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/30 rounded-lg p-6">
            <div className="flex items-center mb-3">
              <i className="fas fa-graduation-cap text-2xl text-green-400 mr-3"></i>
              <h3 className="font-semibold">Industry Recognition</h3>
            </div>
            <p className="text-slate-300 text-sm mb-2">
              DEF CON speaker, OWASP contributor, security research published
            </p>
            <div className="flex justify-between text-xs text-slate-400">
              <span>Conference Speaker</span>
              <span className="text-green-400">EXPERT</span>
            </div>
          </div>
        </div>

        {/* Recent Achievements Timeline */}
        <div className="bg-cyber-light/10 border border-slate-700 rounded-lg p-8">
          <h3 className="text-2xl font-bold mb-6 text-center">
            <span className="text-matrix-green">Recent Achievements</span>
          </h3>
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="w-3 h-3 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <div className="flex justify-between items-center mb-1">
                  <h4 className="font-semibold">Critical RCE in Enterprise SaaS Platform</h4>
                  <span className="text-xs text-slate-500">Dec 2024</span>
                </div>
                <p className="text-slate-400 text-sm">Discovered and reported critical remote code execution vulnerability, earning $15,000 bounty</p>
                <div className="mt-2">
                  <span className="inline-block px-2 py-1 bg-red-500/20 text-red-400 text-xs rounded">CRITICAL</span>
                  <span className="inline-block px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded ml-2">$15K BOUNTY</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-start space-x-4">
              <div className="w-3 h-3 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <div className="flex justify-between items-center mb-1">
                  <h4 className="font-semibold">AI Security Research Publication</h4>
                  <span className="text-xs text-slate-500">Nov 2024</span>
                </div>
                <p className="text-slate-400 text-sm">Published paper on adversarial attacks against ML-based security systems at NeurIPS Security Workshop</p>
                <div className="mt-2">
                  <span className="inline-block px-2 py-1 bg-purple-500/20 text-purple-400 text-xs rounded">RESEARCH</span>
                  <span className="inline-block px-2 py-1 bg-blue-500/20 text-blue-400 text-xs rounded ml-2">NEURIPS</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-start space-x-4">
              <div className="w-3 h-3 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <div className="flex justify-between items-center mb-1">
                  <h4 className="font-semibold">CVE-2024-45832 Published</h4>
                  <span className="text-xs text-slate-500">Oct 2024</span>
                </div>
                <p className="text-slate-400 text-sm">Discovered privilege escalation vulnerability in popular Linux container runtime (CVSS 9.1)</p>
                <div className="mt-2">
                  <span className="inline-block px-2 py-1 bg-red-500/20 text-red-400 text-xs rounded">CVE</span>
                  <span className="inline-block px-2 py-1 bg-orange-500/20 text-orange-400 text-xs rounded ml-2">CVSS 9.1</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;