import { useState, useEffect } from "react";

const HudStatusbar = () => {
  const [time, setTime] = useState("");
  const [fps, setFps] = useState(60);
  const [packets, setPackets] = useState(48213);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setTime(
        now.toISOString().slice(11, 19) + " UTC"
      );
      setFps(() => 58 + Math.floor(Math.random() * 4));
      setPackets((p) => p + Math.floor(Math.random() * 7));
    };
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full z-[60] h-7 bg-cyber-darker/95 border-b border-matrix-green/20 backdrop-blur-md overflow-hidden">
      {/* left cluster */}
      <div className="absolute left-0 h-full flex items-center gap-3 pl-3 font-mono text-[10px] tracking-wider">
        <span className="flex items-center gap-1.5 text-matrix-green">
          <span className="w-1.5 h-1.5 rounded-full bg-matrix-green animate-pulse-ring" />
          LIVE
        </span>
        <span className="text-slate-500 hidden sm:inline">
          IFACE:<span className="text-matrix-green">wg0</span>
        </span>
        <span className="text-slate-500 hidden md:inline">
          ENC:<span className="text-neon-cyan">AES-256-GCM</span>
        </span>
        <span className="text-slate-500 hidden lg:inline">
          PROTO:<span className="text-warning-orange">TLS1.3/PQC</span>
        </span>
      </div>

      {/* center — scrolling feed */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <span className="font-mono text-[10px] text-slate-600 tracking-[0.3em] hidden lg:inline opacity-70">
          ░▒▓ SECURE CHANNEL ESTABLISHED ▓▒░
        </span>
      </div>

      {/* right cluster */}
      <div className="absolute right-0 h-full flex items-center gap-3 pr-3 font-mono text-[10px] tracking-wider">
        <span className="text-slate-500 hidden md:inline">
          PKTS:<span className="text-matrix-green">{packets.toLocaleString()}</span>
        </span>
        <span className="text-slate-500 hidden lg:inline">
          {fps}FPS
        </span>
        <span className="text-neon-cyan" suppressHydrationWarning>
          {time}
        </span>
      </div>
    </div>
  );
};

export default HudStatusbar;
