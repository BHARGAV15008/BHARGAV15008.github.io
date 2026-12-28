import { Certification } from "@/lib/types";

interface CertificationCardProps {
  certification: Certification;
}

const CertificationCard = ({ certification }: CertificationCardProps) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.8)]";
      case "in-progress": return "bg-yellow-400 shadow-[0_0_8px_rgba(250,204,21,0.8)]";
      case "planned": return "bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.8)]";
      default: return "bg-slate-400";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "completed": return "Completed";
      case "in-progress": return "In Progress";
      case "planned": return "Planned";
      default: return "Unknown";
    }
  };

  return (
    <div className="flex items-center justify-between p-3.5 bg-cyber-darker clip-cyber-sm border border-slate-800 hover:border-matrix-green/40 transition-colors group">
      <div>
        <div className="font-medium font-hud tracking-wide group-hover:text-matrix-green transition-colors">
          {certification.name}
        </div>
        <div className="text-xs font-mono text-slate-500">
          {certification.issuer}
          {certification.validUntil && ` • VALID UNTIL ${certification.validUntil}`}
        </div>
      </div>
      <div
        className={`w-2.5 h-2.5 ${getStatusColor(certification.status)} rounded-full`}
        title={getStatusLabel(certification.status)}
      ></div>
    </div>
  );
};

export default CertificationCard;
