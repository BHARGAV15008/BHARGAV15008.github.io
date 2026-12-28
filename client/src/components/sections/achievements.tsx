const STATS = [
  {
    icon: "fa-bug",
    iconColor: "text-red-400",
    label: "VULNERABILITIES",
    value: "1,247",
    desc: "Critical & High Severity",
    delta: "+127 this month",
  },
  {
    icon: "fa-dollar-sign",
    iconColor: "text-yellow-400",
    label: "BUG BOUNTY",
    value: "$127K+",
    desc: "Total Earnings",
    delta: "Hall of Fame: 12 companies",
  },
  {
    icon: "fa-shield-virus",
    iconColor: "text-purple-400",
    label: "CVE RESEARCH",
    value: "23",
    desc: "CVEs Published",
    delta: "8.9+ CVSS Average",
  },
  {
    icon: "fa-brain",
    iconColor: "text-blue-400",
    label: "AI MODELS",
    value: "99.7%",
    desc: "Detection Accuracy",
    delta: "Enterprise Production",
  },
];

const HIGHLIGHTS = [
  {
    icon: "fa-trophy",
    gradient: "from-red-500/10 to-purple-500/10",
    border: "border-red-500/30",
    title: "Top Researcher",
    desc: "Ranked #7 globally on HackerOne with 98% signal rating",
    left: "2024 ACHIEVEMENT",
    tag: "GOLD STATUS",
    tagColor: "text-yellow-400",
  },
  {
    icon: "fa-code",
    gradient: "from-blue-500/10 to-cyan-500/10",
    border: "border-blue-500/30",
    title: "Open Source Impact",
    desc: "5K+ GitHub stars across security tools and ML frameworks",
    left: "COMMUNITY LEADER",
    tag: "MAINTAINER",
    tagColor: "text-blue-400",
  },
  {
    icon: "fa-graduation-cap",
    gradient: "from-green-500/10 to-emerald-500/10",
    border: "border-green-500/30",
    title: "Industry Recognition",
    desc: "DEF CON speaker, OWASP contributor, security research published",
    left: "CONFERENCE SPEAKER",
    tag: "EXPERT",
    tagColor: "text-green-400",
  },
];

const TIMELINE = [
  {
    dot: "bg-red-400",
    title: "Critical RCE in Enterprise SaaS Platform",
    date: "DEC 2024",
    desc: "Discovered and reported critical remote code execution vulnerability, earning $15,000 bounty",
    tags: [
      { text: "CRITICAL", cls: "bg-red-500/20 text-red-400 border-red-500/30" },
      { text: "$15K BOUNTY", cls: "bg-green-500/20 text-green-400 border-green-500/30" },
    ],
  },
  {
    dot: "bg-blue-400",
    title: "AI Security Research Publication",
    date: "NOV 2024",
    desc: "Published paper on adversarial attacks against ML-based security systems at NeurIPS Security Workshop",
    tags: [
      { text: "RESEARCH", cls: "bg-purple-500/20 text-purple-400 border-purple-500/30" },
      { text: "NEURIPS", cls: "bg-blue-500/20 text-blue-400 border-blue-500/30" },
    ],
  },
  {
    dot: "bg-purple-400",
    title: "CVE-2024-45832 Published",
    date: "OCT 2024",
    desc: "Discovered privilege escalation vulnerability in popular Linux container runtime (CVSS 9.1)",
    tags: [
      { text: "CVE", cls: "bg-red-500/20 text-red-400 border-red-500/30" },
      { text: "CVSS 9.1", cls: "bg-orange-500/20 text-orange-400 border-orange-500/30" },
    ],
  },
];

const Achievements = () => {
  return (
    <section className="py-20 bg-cyber-light/10 relative z-10">
      <div className="container mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-12">
          <p className="font-hud text-[11px] tracking-[0.5em] text-neon-cyan uppercase mb-2">
            // Mission Debrief
          </p>
          <h2 className="text-3xl md:text-4xl font-bold font-display">
            <span className="text-matrix-green text-glow-green font-mono">&gt;</span>{" "}
            COMBAT <span className="text-slate-100">RECORD</span>
          </h2>
          <div className="telemetry-divider w-48 mx-auto mt-4" />
        </div>

        {/* Stats Dashboard — HUD panels */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="group card-cyber clip-cyber p-6 relative overflow-hidden"
            >
              {/* corner glow on hover */}
              <div className="absolute -top-8 -right-8 w-20 h-20 bg-matrix-green/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="flex items-center justify-between mb-4">
                <i className={`fas ${stat.icon} text-2xl ${stat.iconColor} drop-shadow-[0_0_8px_currentColor]`}></i>
                <span className="text-[10px] text-slate-500 font-mono tracking-widest">{stat.label}</span>
              </div>
              <div className="text-3xl font-bold font-hud text-matrix-green text-glow-green mb-1 group-hover:text-neon-cyan group-hover:text-glow-cyan transition-all">
                {stat.value}
              </div>
              <div className="text-slate-400 text-sm">{stat.desc}</div>
              <div className="mt-2 text-[11px] font-mono text-green-400 tracking-wider">
                <span className="text-matrix-green">▲</span> {stat.delta}
              </div>
            </div>
          ))}
        </div>

        {/* Achievement Highlights */}
        <div className="grid md:grid-cols-3 gap-5 mb-16">
          {HIGHLIGHTS.map((item) => (
            <div
              key={item.title}
              className={`bg-gradient-to-r ${item.gradient} border ${item.border} clip-cyber p-6 hover:shadow-[0_0_25px_rgba(0,255,65,0.12)] transition-shadow`}
            >
              <div className="flex items-center mb-3">
                <i className={`fas ${item.icon} text-2xl text-yellow-400 mr-3 drop-shadow-[0_0_8px_currentColor]`}></i>
                <h3 className="font-semibold font-hud tracking-wide">{item.title}</h3>
              </div>
              <p className="text-slate-300 text-sm mb-3">{item.desc}</p>
              <div className="flex justify-between text-[10px] font-mono text-slate-400 tracking-wider">
                <span>{item.left}</span>
                <span className={`${item.tagColor} text-glow-cyan`}>{item.tag}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Achievements Timeline */}
        <div className="card-cyber clip-cyber p-8">
          <h3 className="text-xl font-bold mb-8 font-hud tracking-widest text-center">
            <span className="text-matrix-green text-glow-green font-mono">$</span>{" "}
            tail -f /var/log/achievements.log
          </h3>
          <div className="space-y-8 relative">
            {/* vertical line */}
            <div className="absolute left-[5px] top-2 bottom-2 w-px bg-gradient-to-b from-matrix-green/60 via-neon-cyan/40 to-transparent" />

            {TIMELINE.map((entry) => (
              <div key={entry.title} className="flex items-start space-x-5 relative">
                <div className={`w-[11px] h-[11px] ${entry.dot} rounded-full mt-1.5 flex-shrink-0 shadow-[0_0_10px_currentColor]`} />
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 mb-1">
                    <h4 className="font-semibold font-hud tracking-wide">{entry.title}</h4>
                    <span className="text-[10px] font-mono text-slate-500 tracking-widest">{entry.date}</span>
                  </div>
                  <p className="text-slate-400 text-sm">{entry.desc}</p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {entry.tags.map((tag) => (
                      <span
                        key={tag.text}
                        className={`inline-block px-2 py-0.5 clip-cyber-sm border text-[10px] font-mono tracking-wider ${tag.cls}`}
                      >
                        {tag.text}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
