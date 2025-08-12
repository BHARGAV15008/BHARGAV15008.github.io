import { Certification } from "@/lib/types";

interface CertificationCardProps {
  certification: Certification;
}

const CertificationCard = ({ certification }: CertificationCardProps) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-green-400";
      case "in-progress": return "bg-yellow-400";
      case "planned": return "bg-blue-400";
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
    <div className="flex items-center justify-between p-3 bg-cyber-darker rounded-lg border border-slate-600">
      <div>
        <div className="font-medium">{certification.name}</div>
        <div className="text-sm text-slate-400">
          {certification.issuer}
          {certification.validUntil && ` • Valid until ${certification.validUntil}`}
        </div>
      </div>
      <div className={`w-3 h-3 ${getStatusColor(certification.status)} rounded-full`} 
           title={getStatusLabel(certification.status)}></div>
    </div>
  );
};

export default CertificationCard;
