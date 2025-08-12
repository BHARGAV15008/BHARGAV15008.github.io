import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const PortScanner = () => {
  const [host, setHost] = useState("");
  const [startPort, setStartPort] = useState("");
  const [endPort, setEndPort] = useState("");
  const [results, setResults] = useState<string[]>([]);
  const [isScanning, setIsScanning] = useState(false);
  const [error, setError] = useState("");

  const handleScan = async () => {
    if (!host.trim() || !startPort.trim() || !endPort.trim()) {
      setError("Please fill in all fields");
      return;
    }

    const start = parseInt(startPort);
    const end = parseInt(endPort);

    if (isNaN(start) || isNaN(end) || start <= 0 || end <= 0 || start > end) {
      setError("Invalid port range");
      return;
    }

    setIsScanning(true);
    setError("");
    setResults([]);

    try {
      // Note: Actual port scanning would require backend implementation
      // This is a simulation for demo purposes
      const scanResults: string[] = [];
      const commonPorts = [22, 23, 25, 53, 80, 110, 143, 443, 993, 995];
      
      for (let port = start; port <= Math.min(end, 1000); port++) {
        if (commonPorts.includes(port)) {
          scanResults.push(`Port ${port}: OPEN (${getServiceName(port)})`);
        }
        
        // Simulate scanning delay
        if (port % 10 === 0) {
          await new Promise(resolve => setTimeout(resolve, 100));
          setResults([...scanResults, `Scanning port ${port}...`]);
        }
      }
      
      setResults(scanResults.length > 0 ? scanResults : ["No open ports found in range"]);
    } catch (err) {
      setError("Scan failed");
    } finally {
      setIsScanning(false);
    }
  };

  const getServiceName = (port: number) => {
    const services: Record<number, string> = {
      22: "SSH",
      23: "Telnet",
      25: "SMTP",
      53: "DNS",
      80: "HTTP",
      110: "POP3",
      143: "IMAP",
      443: "HTTPS",
      993: "IMAPS",
      995: "POP3S"
    };
    return services[port] || "Unknown";
  };

  return (
    <Card className="bg-cyber-light/50 backdrop-blur-sm border-slate-700">
      <CardContent className="p-6">
        <div className="flex items-center mb-4">
          <div className="w-10 h-10 bg-red-500/20 rounded-lg flex items-center justify-center mr-3">
            <i className="fas fa-search text-red-400"></i>
          </div>
          <h3 className="text-xl font-semibold">Port Scanner</h3>
        </div>
        
        <p className="text-slate-400 mb-4">Scan common ports on target hosts to identify open services.</p>
        
        <div className="space-y-3">
          <Input
            placeholder="Target IP/Domain (e.g., 192.168.1.1)"
            value={host}
            onChange={(e) => setHost(e.target.value)}
            className="bg-cyber-darker border-slate-600 focus:border-matrix-green"
          />
          <div className="flex gap-2">
            <Input
              placeholder="Start Port"
              value={startPort}
              onChange={(e) => setStartPort(e.target.value)}
              className="flex-1 bg-cyber-darker border-slate-600 focus:border-matrix-green"
            />
            <Input
              placeholder="End Port"
              value={endPort}
              onChange={(e) => setEndPort(e.target.value)}
              className="flex-1 bg-cyber-darker border-slate-600 focus:border-matrix-green"
            />
          </div>
          <Button 
            onClick={handleScan}
            disabled={isScanning}
            className="w-full bg-matrix-green text-cyber-dark hover:bg-neon-cyan disabled:opacity-50"
          >
            {isScanning ? "Scanning..." : "Start Scan"}
          </Button>
          <div className="bg-cyber-darker border border-slate-600 rounded-lg p-3 min-h-[100px] max-h-[200px] overflow-y-auto">
            {error && (
              <div className="text-red-400 text-sm font-mono">{error}</div>
            )}
            {results.length > 0 ? (
              <div className="text-xs font-mono space-y-1">
                {results.map((result, index) => (
                  <div key={index} className={
                    result.includes("OPEN") ? "text-green-400" : 
                    result.includes("Scanning") ? "text-blue-400" : 
                    "text-slate-300"
                  }>
                    {result}
                  </div>
                ))}
              </div>
            ) : !error && !isScanning && (
              <div className="text-xs text-slate-500 font-mono">
                Scan results will appear here...
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PortScanner;
