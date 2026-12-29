const STATS = [
  {
    icon: "fa-bug",
    iconColor: "text-red-400",
    label: "VAPT VULNS",
    value: "50+",
    desc: "Web & Network Findings",
    delta: "C-DAC & CFSS Audits",
  },
  {
    icon: "fa-network-wired",
    iconColor: "text-matrix-green",
    label: "PACKET TELEMETRY",
    value: "9.45M+",
    desc: "Packets Streamed (No OOM)",
    delta: "1.0000 KS-Test ROC-AUC",
  },
  {
    icon: "fa-shield-virus",
    iconColor: "text-purple-400",
    label: "SOC VERIFICATION",
    value: "398",
    desc: "Passing Security Tests",
    delta: "1,708 Assertions Verified",
  },
  {
    icon: "fa-brain",
    iconColor: "text-blue-400",
    label: "AI / ML MODELS",
    value: "99.97%",
    desc: "Flow Classification Acc.",
    delta: "95% CV • 40% Lower Latency",
  },
];

const HIGHLIGHTS = [
  {
    icon: "fa-file-alt",
    gradient: "from-red-500/10 to-purple-500/10",
    border: "border-red-500/30",
    title: "ARES Conference Paper",
    desc: "Authored & passed 'Detecting Pool-Based Cryptocurrency Mining under Anonymity Preserving Tool'",
    left: "PEER-REVIEWED RESEARCH",
    tag: "PUBLISHED",
    tagColor: "text-matrix-green",
  },
  {
    icon: "fa-network-wired",
    gradient: "from-blue-500/10 to-cyan-500/10",
    border: "border-blue-500/30",
    title: "Network & SOC Architecture",
    desc: "Built Hidden Shadow SOC, EncryptedTraffic NDR (JA4/PQC), and NetSpectre AF_PACKET analyzer",
    left: "SYSTEMS & TELEMETRY",
    tag: "eBPF / DPI",
    tagColor: "text-neon-cyan",
  },
  {
    icon: "fa-graduation-cap",
    gradient: "from-green-500/10 to-emerald-500/10",
    border: "border-green-500/30",
    title: "IIIT Delhi — M.Tech CSE",
    desc: "Specializing in Network & System Security, Cryptography, ML, and Distributed Systems",
    left: "2024 – 2026 • NEW DELHI",
    tag: "CGPA 7.77",
    tagColor: "text-green-400",
  },
];

const TIMELINE = [
  {
    dot: "bg-matrix-green",
    title: "Cybersecurity Intern (AI Anomaly Detection) — CFSS",
    date: "FEB 2026 – MAY 2026",
    desc: "Architected 6 high-fidelity security simulation toolkits (OSINT, Cloud IAM, Blockchain, VAPT, SIEM, Forensics), generated 6 LaTeX CVSS 3.1 audit reports, and cut false positive anomaly alarms by 40%.",
    tags: [
      { text: "SIEM / SOC", cls: "bg-green-500/20 text-green-400 border-green-500/30" },
      { text: "MITRE ATT&CK", cls: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30" },
    ],
  },
  {
    dot: "bg-purple-400",
    title: "M.Tech Thesis & ARES Research — IIIT Delhi",
    date: "JAN 2025 – JUN 2026",
    desc: "Engineered streaming tshark + KS-Test cryptojacking detector (9.45M+ packets, 1.0000 ROC-AUC) and chunked float32 ML pipeline over 25+ GB flow logs (97.13% F1, 98.80% zero-knowledge ROC-AUC).",
    tags: [
      { text: "ARES PAPER", cls: "bg-purple-500/20 text-purple-400 border-purple-500/30" },
      { text: "9.45M+ PKTS", cls: "bg-blue-500/20 text-blue-400 border-blue-500/30" },
    ],
  },
  {
    dot: "bg-red-400",
    title: "Ethical Hacking & VAPT Intern — C-DAC Noida",
    date: "NOV 2024 – DEC 2024",
    desc: "Conducted web & enterprise network penetration testing, uncovering 50+ vulnerabilities (SQLi, XSS, CSRF) using Metasploit, Nmap, Burp Suite, Wireshark, Argus, and ElasticSearch.",
    tags: [
      { text: "50+ VULNS", cls: "bg-red-500/20 text-red-400 border-red-500/30" },
      { text: "CEH LABS", cls: "bg-orange-500/20 text-orange-400 border-orange-500/30" },
    ],
  },
  {
    dot: "bg-blue-400",
    title: "AI/ML Intern — Scaledge Technology",
    date: "FEB 2023 – OCT 2023",
    desc: "Delivered 95% accuracy landmark CV models, 30+ FPS DeepSORT object tracking, and Kubernetes/AWS EC2 microservices serving 1,000+ concurrent users with 40% lower latency.",
    tags: [
      { text: "PYTORCH / CV", cls: "bg-blue-500/20 text-blue-400 border-blue-500/30" },
      { text: "AWS / K8S", cls: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30" },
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
