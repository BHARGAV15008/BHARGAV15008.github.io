import { useEffect, useId, useState } from "react";
import { Shield, Cpu, Terminal, Lock } from "lucide-react";

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  variant?: "threat" | "zero-day" | "quantum" | "adversarial";
}

export function SafeImage({ src, alt, className = "h-48 w-full object-cover", variant = "threat" }: SafeImageProps) {
  const [failed, setFailed] = useState(false);
  const patternId = useId();

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (src && !failed) {
    return (
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={className}
      />
    );
  }

  const Icon =
    variant === "quantum"
      ? Lock
      : variant === "adversarial"
      ? Cpu
      : variant === "zero-day"
      ? Terminal
      : Shield;

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0e1726] via-[#0b1220] to-[#0a1b19] ${className}`}
      role="img"
      aria-label={alt}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 400 240"
        className="absolute inset-0 h-full w-full opacity-30"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id={patternId} width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke="rgba(52,211,153,0.18)" strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect width="400" height="240" fill={`url(#${patternId})`} />
        {variant === "quantum" && (
          <>
            <circle cx="200" cy="120" r="68" fill="none" stroke="rgba(52,211,153,0.35)" strokeWidth="1" />
            <ellipse cx="200" cy="120" rx="110" ry="38" transform="rotate(-24 200 120)" fill="none" stroke="rgba(148,163,184,0.3)" strokeWidth="1" />
          </>
        )}
        {variant === "adversarial" && (
          <>
            <line x1="90" y1="60" x2="200" y2="120" stroke="rgba(52,211,153,0.4)" strokeWidth="1.2" />
            <line x1="90" y1="180" x2="200" y2="120" stroke="rgba(148,163,184,0.35)" strokeWidth="1.2" />
            <line x1="200" y1="120" x2="310" y2="75" stroke="rgba(52,211,153,0.4)" strokeWidth="1.2" />
            <line x1="200" y1="120" x2="310" y2="165" stroke="rgba(148,163,184,0.35)" strokeWidth="1.2" />
          </>
        )}
        {variant === "threat" && (
          <>
            <polyline points="40,180 120,130 190,145 270,80 360,95" fill="none" stroke="rgba(52,211,153,0.45)" strokeWidth="1.5" />
            <circle cx="270" cy="80" r="5" fill="rgba(52,211,153,0.65)" />
          </>
        )}
        {variant === "zero-day" && (
          <>
            <rect x="70" y="55" width="260" height="130" rx="10" fill="none" stroke="rgba(148,163,184,0.28)" strokeWidth="1" />
            <line x1="95" y1="95" x2="210" y2="95" stroke="rgba(52,211,153,0.45)" strokeWidth="2" />
            <line x1="95" y1="122" x2="280" y2="122" stroke="rgba(148,163,184,0.28)" strokeWidth="1.5" />
            <line x1="95" y1="146" x2="170" y2="146" stroke="rgba(52,211,153,0.3)" strokeWidth="1.5" />
          </>
        )}
      </svg>
      <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-500/30 bg-[#0d131d]/90">
        <Icon className="h-5 w-5 text-emerald-400" aria-hidden="true" />
      </div>
    </div>
  );
}
