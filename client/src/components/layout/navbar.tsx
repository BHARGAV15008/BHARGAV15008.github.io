import { useState } from "react";
import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";

const Navbar = () => {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { href: "/", label: "HOME", cmd: "~" },
    { href: "/projects", label: "PROJECTS", cmd: "01" },
    { href: "/tools", label: "ARSENAL", cmd: "02" },
    { href: "/skills", label: "SKILLS", cmd: "03" },
    { href: "/blog", label: "INTEL", cmd: "04" },
    { href: "/contact", label: "CONTACT", cmd: "05" },
  ];

  const isActive = (href: string) => {
    if (href === "/") {
      return location === "/";
    }
    return location.startsWith(href);
  };

  return (
    <nav className="fixed top-7 left-0 w-full bg-cyber-dark/90 backdrop-blur-md border-b border-matrix-green/15 z-50">
      {/* top accent line */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-matrix-green/50 to-transparent" />

      <div className="container mx-auto px-6 py-3">
        <div className="flex items-center justify-between">
          {/* Logo — terminal style */}
          <Link href="/" className="flex items-center space-x-2.5 group">
            <div className="w-9 h-9 bg-gradient-to-br from-matrix-green to-neon-cyan clip-cyber-sm flex items-center justify-center shadow-[0_0_16px_rgba(0,255,65,0.35)] group-hover:shadow-[0_0_24px_rgba(0,255,65,0.55)] transition-shadow">
              <i className="fas fa-terminal text-cyber-dark text-sm font-bold"></i>
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-hud font-bold text-lg text-matrix-green text-glow-green tracking-widest">
                BJ_SEC
              </span>
              <span className="font-mono text-[9px] text-slate-500 tracking-[0.25em]">
                v4.2.0 // STABLE
              </span>
            </div>
          </Link>

          {/* Desktop nav — indexed commands */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group relative px-3.5 py-2 clip-tag font-mono text-xs tracking-wider transition-all duration-300",
                  isActive(item.href)
                    ? "text-matrix-green bg-matrix-green/10 text-glow-green"
                    : "text-slate-400 hover:text-matrix-green hover:bg-matrix-green/5"
                )}
              >
                <span className={cn(
                  "mr-1.5 text-[9px]",
                  isActive(item.href) ? "text-neon-cyan" : "text-slate-600 group-hover:text-neon-cyan"
                )}>
                  [{item.cmd}]
                </span>
                {item.label}
                {isActive(item.href) && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-px bg-matrix-green shadow-[0_0_8px_rgba(0,255,65,0.8)]" />
                )}
              </Link>
            ))}
          </div>

          {/* Right cluster */}
          <div className="flex items-center space-x-3">
            <span className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1 clip-tag bg-matrix-green/10 border border-matrix-green/30 font-mono text-[10px] text-matrix-green tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-matrix-green animate-pulse"></span>
              ROOT@BHARGAV15008
            </span>
            <div className="hidden sm:flex items-center gap-3 pl-3 border-l border-slate-800">
              <a
                href="https://github.com/BHARGAV15008"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="text-slate-500 hover:text-matrix-green hover:drop-shadow-[0_0_6px_rgba(0,255,65,0.8)] transition-all"
              >
                <i className="fab fa-github text-lg"></i>
              </a>
              <a
                href="https://www.linkedin.com/in/bhargav-jani-77334319b"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="text-slate-500 hover:text-neon-cyan hover:drop-shadow-[0_0_6px_rgba(45,212,191,0.8)] transition-all"
              >
                <i className="fab fa-linkedin text-lg"></i>
              </a>
            </div>
            <button
              className="md:hidden text-slate-400 hover:text-matrix-green transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <i className={`fas ${isMobileMenuOpen ? "fa-times" : "fa-bars"} text-lg`}></i>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-3 pb-3 border-t border-matrix-green/15">
            <div className="flex flex-col space-y-1 mt-3">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "py-2.5 px-4 clip-cyber-sm font-mono text-xs tracking-wider transition-colors",
                    isActive(item.href)
                      ? "text-matrix-green bg-matrix-green/10 border border-matrix-green/30"
                      : "text-slate-400 hover:text-matrix-green hover:bg-cyber-light"
                  )}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <span className="text-neon-cyan mr-2 text-[9px]">[{item.cmd}]</span>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
