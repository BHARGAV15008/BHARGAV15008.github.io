import JWTDecoder from "@/components/tools/jwt-decoder";
import HashGenerator from "@/components/tools/hash-generator";
import PortScanner from "@/components/tools/port-scanner";
import PasswordChecker from "@/components/tools/password-checker";
import Base64Encoder from "@/components/tools/base64-encoder";
import SQLiGenerator from "@/components/tools/sqli-generator";
import NetworkScanner from "@/components/tools/network-scanner";
import PayloadGenerator from "@/components/tools/payload-generator";
import ThreatIntelLookup from "@/components/tools/threat-intel-lookup";
import MalwareAnalyzer from "@/components/tools/malware-analyzer";
import ForensicsToolkit from "@/components/tools/forensics-toolkit";
import PageHeader from "@/components/layout/page-header";

const CATEGORIES = [
  {
    icon: "fa-network-wired",
    color: "text-blue-400",
    title: "Network Security",
    desc: "Advanced scanning, reconnaissance, and network analysis tools",
  },
  {
    icon: "fa-bug",
    color: "text-red-400",
    title: "Penetration Testing",
    desc: "Payload generation, exploitation, and vulnerability assessment",
  },
  {
    icon: "fa-shield-alt",
    color: "text-green-400",
    title: "Threat Intelligence",
    desc: "IoC analysis, reputation scoring, and threat hunting capabilities",
  },
];

const Tools = () => {
  return (
    <section className="py-20 pt-36 bg-cyber-dark/50 relative z-10">
      <div className="container mx-auto px-6">
        <PageHeader
          kicker="Offensive Toolkit"
          title={<>SECURITY <span className="text-neon-cyan text-glow-cyan">ARSENAL</span></>}
          description="Professional-grade cybersecurity tools for penetration testing, threat hunting, and security research"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Enterprise Tools (3-column span) */}
          <MalwareAnalyzer />

          {/* Advanced Tools (2-column span) */}
          <NetworkScanner />
          <PayloadGenerator />
          <ForensicsToolkit />

          {/* Standard Tools */}
          <ThreatIntelLookup />
          <JWTDecoder />
          <HashGenerator />
          <PasswordChecker />
          <Base64Encoder />
          <SQLiGenerator />
          <PortScanner />
        </div>

        {/* Tool Categories */}
        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.title}
              className="card-cyber clip-cyber text-center p-6 group"
            >
              <i className={`fas ${cat.icon} text-4xl ${cat.color} mb-4 drop-shadow-[0_0_10px_currentColor] group-hover:scale-110 transition-transform`}></i>
              <h3 className="text-lg font-semibold font-hud tracking-widest mb-2">{cat.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{cat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tools;
