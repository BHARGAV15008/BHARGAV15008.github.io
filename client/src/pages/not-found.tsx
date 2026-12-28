import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-cyber-darker relative z-10 px-4 pt-24">
      <div className="w-full max-w-lg card-cyber clip-cyber p-10 text-center relative overflow-hidden">
        <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none" />
        <p className="font-hud text-[11px] tracking-[0.5em] text-warning-orange uppercase mb-3 relative">
          // Critical Error
        </p>
        <div className="font-mono text-6xl md:text-7xl font-bold text-red-500 text-glow-red mb-4 relative">
          404
        </div>
        <h1 className="text-xl font-bold font-hud tracking-widest text-slate-100 mb-3 relative">
          SEGMENTATION FAULT — ROUTE NOT FOUND
        </h1>
        <p className="text-sm font-mono text-slate-500 mb-8 relative">
          <span className="text-matrix-green">$</span> find / -path "{"{requested}"}" → 0 results
        </p>
        <Link
          href="/"
          className="inline-flex items-center clip-tag px-6 py-2.5 bg-gradient-to-r from-matrix-green to-neon-cyan text-cyber-darker font-hud font-semibold tracking-widest text-sm hover:animate-glow transition-all relative"
        >
          <i className="fas fa-terminal mr-2"></i>
          ./return_home
        </Link>
      </div>
    </div>
  );
}
