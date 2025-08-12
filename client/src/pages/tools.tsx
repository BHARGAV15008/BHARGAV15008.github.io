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

const Tools = () => {
  return (
    <section className="py-20 pt-32 bg-cyber-dark/50 relative z-10">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-matrix-green font-mono">$</span> Advanced Security Arsenal
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Professional-grade cybersecurity tools for penetration testing, threat hunting, and security research
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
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
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="text-center p-6 bg-cyber-light/20 rounded-lg border border-slate-700">
            <i className="fas fa-network-wired text-4xl text-blue-400 mb-4"></i>
            <h3 className="text-xl font-semibold mb-2">Network Security</h3>
            <p className="text-slate-400 text-sm">
              Advanced scanning, reconnaissance, and network analysis tools
            </p>
          </div>
          <div className="text-center p-6 bg-cyber-light/20 rounded-lg border border-slate-700">
            <i className="fas fa-bug text-4xl text-red-400 mb-4"></i>
            <h3 className="text-xl font-semibold mb-2">Penetration Testing</h3>
            <p className="text-slate-400 text-sm">
              Payload generation, exploitation, and vulnerability assessment
            </p>
          </div>
          <div className="text-center p-6 bg-cyber-light/20 rounded-lg border border-slate-700">
            <i className="fas fa-shield-alt text-4xl text-green-400 mb-4"></i>
            <h3 className="text-xl font-semibold mb-2">Threat Intelligence</h3>
            <p className="text-slate-400 text-sm">
              IoC analysis, reputation scoring, and threat hunting capabilities
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Tools;
