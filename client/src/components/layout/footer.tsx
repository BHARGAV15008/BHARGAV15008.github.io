import { Link } from "wouter";

const Footer = () => {
  return (
    <footer className="border-t border-matrix-green/15 relative z-10 bg-cyber-darker/80 backdrop-blur-md">
      {/* accent line */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-matrix-green/40 to-transparent" />

      <div className="container mx-auto px-6 py-10">
        {/* top row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
          <Link href="/" className="flex items-center space-x-2.5 group">
            <div className="w-9 h-9 bg-gradient-to-br from-matrix-green to-neon-cyan clip-cyber-sm flex items-center justify-center shadow-[0_0_16px_rgba(0,255,65,0.3)]">
              <i className="fas fa-terminal text-cyber-dark text-sm font-bold"></i>
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-hud font-bold text-lg text-matrix-green text-glow-green tracking-widest">BJ_SEC</span>
              <span className="font-mono text-[9px] text-slate-500 tracking-[0.25em]">END OF TRANSMISSION</span>
            </div>
          </Link>

          <div className="text-center font-mono">
            <p className="text-slate-400 text-sm">
              <span className="text-matrix-green">©</span> 2026 BHARGAV JANI
              <span className="text-slate-600 mx-2">///</span>
              <span className="text-slate-500">ALL RIGHTS RESERVED</span>
            </p>
            <p className="text-[11px] mt-1.5 text-slate-600 tracking-wider">
              <span className="text-neon-cyan">$</span> built with --precision --react --express --tailwind
            </p>
          </div>

          <div className="flex items-center space-x-3">
            {[
              { href: "https://github.com/BHARGAV15008", icon: "fa-github", label: "GitHub", hover: "hover:text-matrix-green" },
              { href: "https://www.linkedin.com/in/bhargav-jani-77334319b", icon: "fa-linkedin", label: "LinkedIn", hover: "hover:text-neon-cyan" },
              { href: "https://twitter.com", icon: "fa-twitter", label: "Twitter", hover: "hover:text-code-blue" },
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className={`w-9 h-9 clip-cyber-sm bg-cyber-light/50 border border-slate-800 flex items-center justify-center text-slate-500 ${social.hover} hover:border-matrix-green/50 hover:shadow-[0_0_12px_rgba(0,255,65,0.25)] transition-all`}
              >
                <i className={`fab ${social.icon}`}></i>
              </a>
            ))}
          </div>
        </div>

        {/* telemetry divider */}
        <div className="telemetry-divider mb-4" />

        {/* bottom system bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-[10px] text-slate-600 tracking-wider">
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-matrix-green animate-pulse" />
            SYSTEM STATUS: <span className="text-matrix-green">OPERATIONAL</span>
          </span>
          <span className="hidden md:inline text-slate-700">
            ░▒▓ ENCRYPTED CONNECTION — NO LOGS, NO TRACE ▓▒░
          </span>
          <span>
            BUILD: <span className="text-neon-cyan">v4.2.0</span> • KERNEL: <span className="text-neon-cyan">linux-x86_64</span>
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
