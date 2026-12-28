import { useState, useEffect, useRef } from "react";

interface BootLine {
  text: string;
  status?: "OK" | "WARN" | "FAIL";
  delay: number;
}

const BOOT_LINES: BootLine[] = [
  { text: "BJ_SEC BIOS v4.2.0 — Secure Boot Chain Verified", delay: 140 },
  { text: "CPU: NEURAL-X QUANTUM CORE @ 5.2GHz ............", status: "OK", delay: 90 },
  { text: "MEM: 65536MB ENCRYPTED RAM (AES-256-GCM) ........", status: "OK", delay: 90 },
  { text: "NET: TOR RELAY HANDSHAKE ......................", status: "OK", delay: 120 },
  { text: "VPN: WIREGUARD TUNNEL [PFS-X25519] ............", status: "OK", delay: 100 },
  { text: "IDS: SNORT INLINE — SIGNATURE DB LOADED .......", status: "OK", delay: 80 },
  { text: "0DAY: 0 UNKNOWN PROCESSES DETECTED ............", status: "OK", delay: 70 },
  { text: "HONEY: 3 POT SCAN ATTEMPTS LOGGED .............", status: "WARN", delay: 130 },
  { text: "MOUNT: /portfolio — DECRYPTING ASSETS .........", status: "OK", delay: 150 },
  { text: "ACCESS GRANTED — WELCOME, OPERATOR", delay: 200 },
];

const BootSequence = ({ onComplete }: { onComplete: () => void }) => {
  const [lines, setLines] = useState<BootLine[]>([]);
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [skippable, setSkippable] = useState(false);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    // Mark skippable after first line renders
    const skipTimer = setTimeout(() => setSkippable(true), 400);

    let cumulative = 0;
    BOOT_LINES.forEach((line, i) => {
      cumulative += line.delay;
      const t = setTimeout(() => {
        setLines((prev) => [...prev, line]);
        setProgress(Math.round(((i + 1) / BOOT_LINES.length) * 100));
      }, cumulative);
      timersRef.current.push(t);
    });

    const exitTimer = setTimeout(() => setExiting(true), cumulative + 650);
    timersRef.current.push(exitTimer);

    return () => {
      clearTimeout(skipTimer);
      timersRef.current.forEach(clearTimeout);
    };
  }, []);

  useEffect(() => {
    if (!exiting) return;
    const t = setTimeout(onComplete, 600);
    return () => clearTimeout(t);
  }, [exiting, onComplete]);

  const skip = () => {
    if (!skippable || exiting) return;
    timersRef.current.forEach(clearTimeout);
    setExiting(true);
  };

  return (
    <div
      role="status"
      aria-label="System booting"
      onClick={skip}
      className={`fixed inset-0 z-[100] bg-cyber-darker flex items-center justify-center cursor-pointer transition-all duration-500 ${
        exiting ? "opacity-0 scale-[1.04] pointer-events-none" : "opacity-100"
      }`}
    >
      {/* scan sweep */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="scan-sweep" />
      </div>

      <div className="w-full max-w-2xl px-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 font-mono text-[11px] text-slate-500">
          <span className="hud-label text-matrix-green text-glow-green">
            ██ BJ_SEC SECURE BOOT
          </span>
          <span className={skippable ? "animate-pulse" : "opacity-0"}>
            [ CLICK TO SKIP ]
          </span>
        </div>

        {/* Boot log */}
        <div className="boot-text text-[12px] sm:text-[13px] leading-relaxed min-h-[280px] text-matrix-green">
          {lines.map((line, i) => (
            <div key={i} className="flex justify-between items-baseline gap-4">
              <span className={i === lines.length - 1 ? "block-cursor" : ""}>
                {line.text}
              </span>
              {line.status && (
                <span
                  className={`shrink-0 ${
                    line.status === "OK"
                      ? "text-matrix-green"
                      : line.status === "WARN"
                      ? "text-warning-orange"
                      : "text-red-500"
                  }`}
                >
                  [{line.status}]
                </span>
              )}
            </div>
          ))}
        </div>

        {/* Progress */}
        <div className="mt-6">
          <div className="flex justify-between font-mono text-[11px] text-slate-500 mb-2">
            <span>DECRYPTING PORTFOLIO ASSETS</span>
            <span className="text-neon-cyan">{progress}%</span>
          </div>
          <div className="h-1.5 bg-cyber-light/60 overflow-hidden clip-cyber-sm">
            <div
              className="h-full bg-gradient-to-r from-matrix-green to-neon-cyan transition-all duration-200 shadow-[0_0_12px_rgba(0,255,65,0.6)]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BootSequence;
