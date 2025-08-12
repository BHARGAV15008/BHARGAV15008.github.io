import JWTDecoder from "@/components/tools/jwt-decoder";
import HashGenerator from "@/components/tools/hash-generator";
import PortScanner from "@/components/tools/port-scanner";
import PasswordChecker from "@/components/tools/password-checker";
import Base64Encoder from "@/components/tools/base64-encoder";
import SQLiGenerator from "@/components/tools/sqli-generator";

const Tools = () => {
  return (
    <section className="py-20 pt-32 bg-cyber-dark/50 relative z-10">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-matrix-green font-mono">$</span> Security Tools
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Interactive cybersecurity and networking tools built for hands-on testing
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <JWTDecoder />
          <HashGenerator />
          <PortScanner />
          <PasswordChecker />
          <Base64Encoder />
          <SQLiGenerator />
        </div>
      </div>
    </section>
  );
};

export default Tools;
