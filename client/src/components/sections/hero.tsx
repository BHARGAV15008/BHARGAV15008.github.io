import { useState, useEffect } from "react";
import { Link } from "wouter";
import InteractiveTerminal from "@/components/sections/interactive-terminal";

const STATS = [
  { label: "VULNS FOUND", value: "150+", icon: "fa-bug" },
  { label: "CVE CREDITS", value: "12", icon: "fa-shield-alt" },
  { label: "HALLS OF FAME", value: "25+", icon: "fa-trophy" },
  { label: "UPTIME", value: "99.9%", icon: "fa-server" },
];

const Hero = () => {
  const [displayText, setDisplayText] = useState("");
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const fullText = "BHARGAV JANI";

  useEffect(() => {
    if (displayText.length < fullText.length) {
      const timeout = setTimeout(() => {
        setDisplayText(fullText.slice(0, displayText.length + 1));
      }, 90);
      return () => clearTimeout(timeout);
    } else {
      setIsTypingComplete(true);
    }
  }, [displayText, fullText]);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-28 pb-16 z-10 overflow-hidden">
      {/* ambient scan sweep */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="scan-sweep opacity-60" />
      </div>

      <div className="container mx-auto px-6 text-center">
        <div className="max-w-4xl mx-auto">

          {/* Hacker Telemetry HUD — clipped panel */}
          <div className="inline-flex flex-wrap items-center justify-center gap-3 px-5 py-2 mb-8 clip-tag bg-cyber-light/40 border border-matrix-green/30 font-mono text-[11px] text-slate-300 backdrop-blur-sm tracking-wider">
            <span className="flex items-center gap-1.5 text-matrix-green">
              <span className="w-2 h-2 rounded-full bg-matrix-green animate-pulse-ring"></span>
              SYS.ONLINE
            </span>
            <span className="text-slate-700">│</span>
            <span>NODE: <span className="text-neon-cyan">BHARGAV15008</span></span>
            <span className="text-slate-700">│</span>
            <span>ACCESS: <span className="text-warning-orange text-glow-red">ROOT</span></span>
            <span className="text-slate-700 hidden sm:inline">│</span>
            <span className="hidden sm:inline">CLEARANCE: <span className="text-matrix-green">LEVEL-5</span></span>
          </div>

          <div className="mb-8">
            <p className="font-hud text-xs tracking-[0.5em] text-neon-cyan mb-4 uppercase">
              // Identity De classified
            </p>
            <h1 className="text-5xl md:text-8xl font-bold mb-4 tracking-tight font-display">
              <span className="text-matrix-green font-mono text-4xl md:text-6xl align-top mr-2 text-glow-green">&gt;_</span>
              <span
                className="glitch-ambient inline-block overflow-hidden whitespace-nowrap drop-shadow-[0_0_15px_rgba(0,255,65,0.25)]"
                data-text={displayText || " "}
              >
                {displayText}
              </span>
              {!isTypingComplete && (
                <span className="inline-block w-4 md:w-6 border-r-4 border-matrix-green animate-pulse align-middle h-10 md:h-16 ml-1" />
              )}
            </h1>

            {/* Code signature line */}
            <div className="font-mono text-base md:text-xl text-slate-400 mb-6 flex flex-wrap items-baseline justify-center gap-x-1">
              <span className="text-code-blue">$ whoami --roles</span>
              <span className="text-slate-600">→</span>
              <span className="text-warning-orange">PenetrationTester</span>
              <span className="text-slate-600">,</span>
              <span className="text-neon-cyan">BugBountyHunter</span>
              <span className="text-slate-600">,</span>
              <span className="text-matrix-green text-glow-green">AIEngineer</span>
            </div>

            {/* Divider */}
            <div className="telemetry-divider w-2/3 mx-auto mb-6" />

            <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed font-light">
              <span className="text-matrix-green font-mono">[</span> Securing systems through
              ethical hacking <span className="text-neon-cyan">&</span> AI-powered defense
              <span className="text-matrix-green font-mono"> ]</span>
            </p>
          </div>

          {/* CTA buttons — clipped command buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-14">
            <Link
              href="/projects"
              className="clip-tag bg-gradient-to-r from-matrix-green to-neon-cyan text-cyber-darker px-8 py-3.5 font-hud font-semibold tracking-widest text-sm hover:animate-glow transition-all duration-300 inline-flex items-center justify-center gap-2 hover:scale-[1.03]"
            >
              <i className="fas fa-folder-open text-xs"></i>
              ./view_projects.sh
            </Link>
            <Link
              href="/tools"
              className="clip-tag border border-neon-cyan text-neon-cyan px-8 py-3.5 font-hud font-semibold tracking-widest text-sm hover:bg-neon-cyan hover:text-cyber-darker hover:shadow-[0_0_25px_rgba(45,212,191,0.5)] transition-all duration-300 inline-flex items-center justify-center gap-2"
            >
              <i className="fas fa-crosshairs text-xs"></i>
              ./launch_arsenal
            </Link>
            <Link
              href="/contact"
              className="clip-tag border border-matrix-green text-matrix-green px-8 py-3.5 font-hud font-semibold tracking-widest text-sm hover:bg-matrix-green hover:text-cyber-darker hover:shadow-[0_0_25px_rgba(0,255,65,0.5)] transition-all duration-300 inline-flex items-center justify-center gap-2"
            >
              <i className="fas fa-satellite-dish text-xs"></i>
              ./get_in_touch
            </Link>
          </div>

          {/* Stat readouts — HUD panels */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-14 max-w-3xl mx-auto">
            {STATS.map((stat, i) => (
              <div
                key={stat.label}
                className="card-cyber clip-cyber-sm px-4 py-3 text-left group"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-mono text-[9px] text-slate-500 tracking-widest group-hover:text-matrix-green transition-colors">
                    {stat.label}
                  </span>
                  <i className={`fas ${stat.icon} text-[10px] text-matrix-green/50 group-hover:text-matrix-green transition-colors`} />
                </div>
                <div className="font-hud font-bold text-xl text-slate-100 text-glow-cyan">
                  {stat.value}
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Hacker Terminal */}
          <InteractiveTerminal />
        </div>
      </div>
    </section>
  );
};

export default Hero;
