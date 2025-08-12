import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface ScanResult {
  host: string;
  port: number;
  service: string;
  version: string;
  state: "open" | "closed" | "filtered";
}

const NetworkScanner = () => {
  const [target, setTarget] = useState("");
  const [scanType, setScanType] = useState("tcp-syn");
  const [results, setResults] = useState<ScanResult[]>([]);
  const [isScanning, setIsScanning] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleScan = async () => {
    if (!target.trim()) {
      return;
    }

    setIsScanning(true);
    setResults([]);
    setProgress(0);

    // Simulate advanced network scanning
    const commonServices = [
      { port: 22, service: "SSH", version: "OpenSSH 8.9" },
      { port: 80, service: "HTTP", version: "Apache 2.4.52" },
      { port: 443, service: "HTTPS", version: "Apache 2.4.52" },
      { port: 21, service: "FTP", version: "vsftpd 3.0.3" },
      { port: 25, service: "SMTP", version: "Postfix 3.6.4" },
      { port: 53, service: "DNS", version: "BIND 9.18.1" },
      { port: 3389, service: "RDP", version: "Microsoft Terminal Services" },
      { port: 5432, service: "PostgreSQL", version: "PostgreSQL 14.5" },
      { port: 3306, service: "MySQL", version: "MySQL 8.0.30" },
      { port: 445, service: "SMB", version: "Samba 4.15.9" }
    ];

    const scanResults: ScanResult[] = [];
    const totalPorts = commonServices.length;

    for (let i = 0; i < totalPorts; i++) {
      const service = commonServices[i];
      setProgress(((i + 1) / totalPorts) * 100);
      
      await new Promise(resolve => setTimeout(resolve, 200));
      
      // Simulate realistic results - not all ports are open
      if (Math.random() > 0.6) {
        scanResults.push({
          host: target,
          port: service.port,
          service: service.service,
          version: service.version,
          state: "open"
        });
      }
    }

    setResults(scanResults);
    setIsScanning(false);
    setProgress(100);
  };

  const getScanTypeDescription = (type: string) => {
    switch (type) {
      case "tcp-syn":
        return "TCP SYN Scan (Stealth)";
      case "tcp-connect":
        return "TCP Connect Scan";
      case "udp":
        return "UDP Scan";
      case "comprehensive":
        return "Comprehensive Scan";
      default:
        return "TCP SYN Scan";
    }
  };

  return (
    <Card className="bg-cyber-light/50 backdrop-blur-sm border-slate-700 col-span-2">
      <CardContent className="p-6">
        <div className="flex items-center mb-4">
          <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center mr-3">
            <i className="fas fa-radar text-orange-400"></i>
          </div>
          <h3 className="text-xl font-semibold">Advanced Network Scanner</h3>
        </div>
        
        <p className="text-slate-400 mb-4">
          Professional-grade network reconnaissance and service enumeration tool.
        </p>
        
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input
              placeholder="Target IP/CIDR (e.g., 192.168.1.0/24)"
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              className="bg-cyber-darker border-slate-600 focus:border-matrix-green"
            />
            <Select value={scanType} onValueChange={setScanType}>
              <SelectTrigger className="bg-cyber-darker border-slate-600 focus:border-matrix-green">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-cyber-darker border-slate-600">
                <SelectItem value="tcp-syn">TCP SYN (Stealth)</SelectItem>
                <SelectItem value="tcp-connect">TCP Connect</SelectItem>
                <SelectItem value="udp">UDP Scan</SelectItem>
                <SelectItem value="comprehensive">Comprehensive</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <Button 
            onClick={handleScan}
            disabled={isScanning || !target.trim()}
            className="w-full bg-matrix-green text-cyber-dark hover:bg-neon-cyan disabled:opacity-50"
          >
            {isScanning ? `Scanning... ${progress.toFixed(0)}%` : "Start Network Scan"}
          </Button>

          {isScanning && (
            <div className="w-full bg-slate-700 rounded-full h-2">
              <div 
                className="bg-matrix-green h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          )}
          
          <div className="bg-cyber-darker border border-slate-600 rounded-lg p-4 max-h-80 overflow-y-auto">
            {results.length > 0 ? (
              <div className="space-y-2">
                <div className="text-xs font-mono text-matrix-green mb-3">
                  <div className="grid grid-cols-4 gap-4 font-semibold border-b border-slate-600 pb-2">
                    <span>PORT</span>
                    <span>SERVICE</span>
                    <span>VERSION</span>
                    <span>STATE</span>
                  </div>
                </div>
                {results.map((result, index) => (
                  <div key={index} className="text-xs font-mono grid grid-cols-4 gap-4 py-1 hover:bg-cyber-light/20 rounded">
                    <span className="text-blue-400">{result.port}/tcp</span>
                    <span className="text-green-400">{result.service}</span>
                    <span className="text-slate-300 truncate" title={result.version}>{result.version}</span>
                    <span className="text-green-400">{result.state.toUpperCase()}</span>
                  </div>
                ))}
              </div>
            ) : !isScanning ? (
              <div className="text-xs text-slate-500 font-mono text-center py-4">
                Configure target and scan type, then click "Start Network Scan"
                <br />
                <span className="text-yellow-400 text-xs mt-2 block">
                  ⚠️ Only scan networks you own or have permission to test
                </span>
              </div>
            ) : (
              <div className="text-xs text-blue-400 font-mono text-center py-4">
                <i className="fas fa-spinner fa-spin mr-2"></i>
                Scanning {target} using {getScanTypeDescription(scanType)}...
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default NetworkScanner;