import { ReactNode } from "react";

interface PageHeaderProps {
  kicker: string;
  title: ReactNode;
  description: string;
}

const PageHeader = ({ kicker, title, description }: PageHeaderProps) => {
  return (
    <div className="text-center mb-14">
      <p className="font-hud text-[11px] tracking-[0.5em] text-neon-cyan uppercase mb-3">
        // {kicker}
      </p>
      <h1 className="text-4xl md:text-5xl font-bold font-display tracking-tight mb-4">
        <span className="text-matrix-green font-mono text-glow-green mr-2">$</span>
        {title}
      </h1>
      <p className="text-lg text-slate-400 max-w-2xl mx-auto font-light leading-relaxed">
        {description}
      </p>
      <div className="telemetry-divider w-48 mx-auto mt-6" />
    </div>
  );
};

export default PageHeader;
