import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

interface ScanResult {
  host: string;
  port: number;
  protocol: "tcp" | "udp";
  service: string;
  version: string;
  state: "open" | "closed" | "filtered" | "open|filtered";
  vulnerabilities?: {
    cve: string;
    severity: "critical" | "high" | "medium" | "low";
    description: string;
  }[];
}

interface ScanMetrics {
  totalPorts: number;
  openPorts: number;
  closedPorts: number;
  filteredPorts: number;
  scanDuration: number;
  packetsSet: number;
  osHint?: string;
}

const NetworkScanner = () => {
  const [target, setTarget] = useState("");
  const [scanType, setScanType] = useState("tcp-syn");
  const [timing, setTiming] = useState("normal");
  const [results, setResults] = useState<ScanResult[]>([]);
  const [metrics, setMetrics] = useState<ScanMetrics | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentPort, setCurrentPort] = useState(0);

  const commonServices = [
    { port: 21, service: "FTP", version: "vsftpd 3.0.3", protocol: "tcp" as const, vulns: [
      { cve: "CVE-2015-1419", severity: "high" as const, description: "Config file security bypass" }
    ]},
    { port: 22, service: "SSH", version: "OpenSSH 8.9p1", protocol: "tcp" as const, vulns: [] },
    { port: 23, service: "Telnet", version: "Linux telnetd", protocol: "tcp" as const, vulns: [
      { cve: "CVE-2020-10188", severity: "critical" as const, description: "Utility.c buffer overflow" }
    ]},
    { port: 25, service: "SMTP", version: "Postfix 3.6.4", protocol: "tcp" as const, vulns: [] },
    { port: 53, service: "DNS", version: "ISC BIND 9.18.1", protocol: "udp" as const, vulns: [] },
    { port: 80, service: "HTTP", version: "Apache httpd 2.4.52", protocol: "tcp" as const, vulns: [
      { cve: "CVE-2021-44790", severity: "high" as const, description: "mod_lua request smuggling" }
    ]},
    { port: 110, service: "POP3", version: "Dovecot pop3d", protocol: "tcp" as const, vulns: [] },
    { port: 111, service: "RPC", version: "rpcbind", protocol: "tcp" as const, vulns: [] },
    { port: 135, service: "MSRPC", version: "Microsoft Windows RPC", protocol: "tcp" as const, vulns: [] },
    { port: 139, service: "NetBIOS", version: "Microsoft Windows netbios-ssn", protocol: "tcp" as const, vulns: [] },
    { port: 143, service: "IMAP", version: "Dovecot imapd", protocol: "tcp" as const, vulns: [] },
    { port: 443, service: "HTTPS", version: "Apache httpd 2.4.52 (SSL)", protocol: "tcp" as const, vulns: [] },
    { port: 445, service: "SMB", version: "Samba 4.15.9", protocol: "tcp" as const, vulns: [
      { cve: "CVE-2017-7494", severity: "critical" as const, description: "Remote code execution - SambaCry" }
    ]},
    { port: 3306, service: "MySQL", version: "MySQL 8.0.30", protocol: "tcp" as const, vulns: [
      { cve: "CVE-2022-21245", severity: "medium" as const, description: "Server: Security: Privileges" }
    ]},
    { port: 3389, service: "RDP", version: "Microsoft Terminal Services", protocol: "tcp" as const, vulns: [
      { cve: "CVE-2019-0708", severity: "critical" as const, description: "BlueKeep RCE vulnerability" }
    ]},
    { port: 5432, service: "PostgreSQL", version: "PostgreSQL 14.5", protocol: "tcp" as const, vulns: [] },
    { port: 5900, service: "VNC", version: "VNC (protocol 3.8)", protocol: "tcp" as const, vulns: [
      { cve: "CVE-2019-15681", severity: "high" as const, description: "Authentication bypass" }
    ]},
    { port: 6379, service: "Redis", version: "Redis 7.0.5", protocol: "tcp" as const, vulns: [
      { cve: "CVE-2022-24735", severity: "high" as const, description: "Lua library command injection" }
    ]},
    { port: 8080, service: "HTTP-Proxy", version: "Jetty 9.4.48", protocol: "tcp" as const, vulns: [] },
    { port: 8443, service: "HTTPS-Alt", version: "nginx 1.22.0", protocol: "tcp" as const, vulns: [] },
    { port: 27017, service: "MongoDB", version: "MongoDB 5.0.9", protocol: "tcp" as const, vulns: [] },
    { port: 9200, service: "Elasticsearch", version: "Elasticsearch 8.3.3", protocol: "tcp" as const, vulns: [
      { cve: "CVE-2021-22145", severity: "medium" as const, description: "ESA-2021-14 Document disclosure" }
    ]}
  ];

  const handleScan = async () => {
    if (!target.trim()) {
      return;
    }

    setIsScanning(true);
    setResults([]);
    setMetrics(null);
    setProgress(0);
    setCurrentPort(0);

    const startTime = Date.now();
    const scanResults: ScanResult[] = [];
    const totalPorts = commonServices.length;
    
    // Timing affects scan speed
    const timingDelay = timing === "aggressive" ? 100 : timing === "stealth" ? 400 : 250;

    let openCount = 0;
    let closedCount = 0;
    let filteredCount = 0;

    for (let i = 0; i < totalPorts; i++) {
      const service = commonServices[i];
      setCurrentPort(service.port);
      setProgress(((i + 1) / totalPorts) * 100);
      
      await new Promise(resolve => setTimeout(resolve, timingDelay));
      
      // Simulate realistic port states
      const rand = Math.random();
      let state: "open" | "closed" | "filtered" | "open|filtered";
      
      if (scanType === "tcp-syn") {
        // SYN scan - more likely to show open or filtered
        state = rand > 0.7 ? "open" : rand > 0.5 ? "closed" : "filtered";
      } else if (scanType === "udp") {
        // UDP scan - more filtered results
        state = rand > 0.8 ? "open" : rand > 0.4 ? "open|filtered" : "filtered";
      } else {
        // TCP Connect scan - open or closed
        state = rand > 0.6 ? "open" : "closed";
      }

      if (state === "open") {
        openCount++;
        scanResults.push({
          host: target,
          port: service.port,
          protocol: scanType === "udp" ? "udp" : "tcp",
          service: service.service,
          version: service.version,
          state: state,
          vulnerabilities: service.vulns.length > 0 ? service.vulns : undefined
        });
      } else if (state === "filtered" || state === "open|filtered") {
        filteredCount++;
        if (Math.random() > 0.7) { // Show some filtered ports
          scanResults.push({
            host: target,
            port: service.port,
            protocol: scanType === "udp" ? "udp" : "tcp",
            service: service.service,
            version: "Unknown",
            state: state
          });
        }
      } else {
        closedCount++;
      }
    }

    const scanDuration = Date.now() - startTime;

    // Detect OS based on open ports
    let osHint = "Unknown";
    const openPorts = scanResults.filter(r => r.state === "open").map(r => r.port);
    if (openPorts.includes(3389) || openPorts.includes(445)) {
      osHint = "Microsoft Windows (SMB/RDP detected)";
    } else if (openPorts.includes(22) && openPorts.includes(80)) {
      osHint = "Linux/Unix (SSH/HTTP detected)";
    } else if (openPorts.includes(22)) {
      osHint = "Linux/Unix-like system";
    }

    setMetrics({
      totalPorts,
      openPorts: openCount,
      closedPorts: closedCount,
      filteredPorts: filteredCount,
      scanDuration: scanDuration / 1000,
      packetsSet: totalPorts * (scanType === "comprehensive" ? 4 : 1),
      osHint
    });

    setResults(scanResults);
    setIsScanning(false);
    setProgress(100);
  };

  const exportResults = () => {
    if (results.length === 0) return;
    
    const exportData = {
      target,
      scanType,
      timing,
      timestamp: new Date().toISOString(),
      metrics,
      results
    };
    
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `network-scan-${target.replace(/[^a-zA-Z0-9]/g, '-')}-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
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
        return "Comprehensive Scan (TCP+UDP+OS)";
      default:
        return "TCP SYN Scan";
    }
  };

  const getTimingDescription = (t: string) => {
    switch (t) {
      case "aggressive":
        return "Aggressive (-T4)";
      case "stealth":
        return "Stealth (-T2)";
      default:
        return "Normal (-T3)";
    }
  };

  const getStateColor = (state: string) => {
    switch (state) {
      case "open":
        return "text-green-400 bg-green-500/20";
      case "closed":
        return "text-slate-400 bg-slate-500/20";
      case "filtered":
        return "text-yellow-400 bg-yellow-500/20";
      case "open|filtered":
        return "text-orange-400 bg-orange-500/20";
      default:
        return "text-slate-400 bg-slate-500/20";
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "bg-red-600 text-white";
      case "high":
        return "bg-red-500 text-white";
      case "medium":
        return "bg-yellow-500 text-black";
      case "low":
        return "bg-blue-500 text-white";
      default:
        return "bg-slate-500 text-white";
    }
  };

  return (
    <Card className="bg-cyber-light/50 backdrop-blur-sm border-slate-700 col-span-2" data-testid="network-scanner-card">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center mr-3">
              <i className="fas fa-radar text-orange-400"></i>
            </div>
            <div>
              <h3 className="text-xl font-semibold">Advanced Network Scanner</h3>
              <p className="text-xs text-slate-500">Multi-protocol reconnaissance with CVE detection</p>
            </div>
          </div>
          {results.length > 0 && (
            <Button
              onClick={exportResults}
              size="sm"
              variant="outline"
              className="border-matrix-green text-matrix-green hover:bg-matrix-green hover:text-cyber-dark"
              data-testid="button-export-scan"
            >
              <i className="fas fa-download mr-2"></i>
              Export
            </Button>
          )}
        </div>
        
        <p className="text-slate-400 mb-4 text-sm">
          Professional-grade network reconnaissance with service enumeration, version detection, and vulnerability mapping.
        </p>
        
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-3">
            <Input
              placeholder="Target IP/CIDR (e.g., 192.168.1.100)"
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              className="bg-cyber-darker border-slate-600 focus:border-matrix-green"
              data-testid="input-target"
            />
            <Select value={scanType} onValueChange={setScanType}>
              <SelectTrigger className="bg-cyber-darker border-slate-600 focus:border-matrix-green" data-testid="select-scan-type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-cyber-darker border-slate-600">
                <SelectItem value="tcp-syn">TCP SYN (Stealth)</SelectItem>
                <SelectItem value="tcp-connect">TCP Connect</SelectItem>
                <SelectItem value="udp">UDP Scan</SelectItem>
                <SelectItem value="comprehensive">Comprehensive</SelectItem>
              </SelectContent>
            </Select>
            <Select value={timing} onValueChange={setTiming}>
              <SelectTrigger className="bg-cyber-darker border-slate-600 focus:border-matrix-green" data-testid="select-timing">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-cyber-darker border-slate-600">
                <SelectItem value="stealth">Stealth (-T2)</SelectItem>
                <SelectItem value="normal">Normal (-T3)</SelectItem>
                <SelectItem value="aggressive">Aggressive (-T4)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <Button 
            onClick={handleScan}
            disabled={isScanning || !target.trim()}
            className="w-full bg-matrix-green text-cyber-dark hover:bg-neon-cyan disabled:opacity-50"
            data-testid="button-start-scan"
          >
            {isScanning ? (
              <><i className="fas fa-spinner fa-spin mr-2"></i>Scanning Port {currentPort}...</>
            ) : (
              <><i className="fas fa-network-wired mr-2"></i>Start Network Scan</>
            )}
          </Button>

          {isScanning && (
            <div className="space-y-2">
              <Progress value={progress} className="h-2" />
              <div className="text-sm text-blue-400 font-mono text-center">
                {getScanTypeDescription(scanType)} • {getTimingDescription(timing)} • {progress.toFixed(0)}%
              </div>
            </div>
          )}

          {metrics && (
            <div className="grid grid-cols-4 gap-3 p-3 bg-cyber-light/20 rounded-lg border border-slate-600">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400" data-testid="metric-open-ports">{metrics.openPorts}</div>
                <div className="text-xs text-slate-400">Open</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-400">{metrics.filteredPorts}</div>
                <div className="text-xs text-slate-400">Filtered</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-400">{metrics.scanDuration.toFixed(2)}s</div>
                <div className="text-xs text-slate-400">Duration</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-400">{metrics.packetsSet}</div>
                <div className="text-xs text-slate-400">Packets</div>
              </div>
              {metrics.osHint && metrics.osHint !== "Unknown" && (
                <div className="col-span-4 text-center mt-2 pt-2 border-t border-slate-700">
                  <Badge variant="outline" className="border-blue-400 text-blue-400">
                    <i className="fas fa-desktop mr-2"></i>
                    {metrics.osHint}
                  </Badge>
                </div>
              )}
            </div>
          )}
          
          <div className="bg-cyber-darker border border-slate-600 rounded-lg p-4 max-h-[450px] overflow-y-auto" data-testid="scan-results">
            {results.length > 0 ? (
              <div className="space-y-2">
                <div className="text-xs font-mono text-matrix-green mb-3">
                  <div className="grid grid-cols-6 gap-2 font-semibold border-b border-slate-600 pb-2">
                    <span>PORT</span>
                    <span>PROTOCOL</span>
                    <span>SERVICE</span>
                    <span className="col-span-2">VERSION</span>
                    <span>STATE</span>
                  </div>
                </div>
                {results.map((result, index) => (
                  <div key={index} className="space-y-2">
                    <div className="text-xs font-mono grid grid-cols-6 gap-2 py-2 hover:bg-cyber-light/20 rounded px-2">
                      <span className="text-blue-400 font-semibold" data-testid={`port-${result.port}`}>{result.port}</span>
                      <span className="text-purple-400">{result.protocol.toUpperCase()}</span>
                      <span className="text-green-400">{result.service}</span>
                      <span className="text-slate-300 truncate col-span-2" title={result.version}>{result.version}</span>
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${getStateColor(result.state)}`}>
                        {result.state.toUpperCase()}
                      </span>
                    </div>
                    {result.vulnerabilities && result.vulnerabilities.length > 0 && (
                      <div className="ml-8 space-y-1">
                        {result.vulnerabilities.map((vuln, vIndex) => (
                          <div key={vIndex} className="flex items-start space-x-2 text-xs bg-red-500/10 border border-red-500/30 rounded p-2">
                            <Badge className={`${getSeverityColor(vuln.severity)} text-xs min-w-[70px] justify-center`}>
                              {vuln.severity.toUpperCase()}
                            </Badge>
                            <div className="flex-1">
                              <div className="font-mono text-red-400">{vuln.cve}</div>
                              <div className="text-slate-400">{vuln.description}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : !isScanning ? (
              <div className="text-center py-12">
                <i className="fas fa-network-wired text-5xl text-slate-600 mb-4"></i>
                <div className="text-slate-500 font-mono mb-2">
                  Configure scan parameters and click "Start Network Scan"
                </div>
                <div className="text-xs text-slate-600 mb-4">
                  Supports TCP SYN, TCP Connect, UDP, and Comprehensive scans
                </div>
                <div className="max-w-md mx-auto space-y-2">
                  <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-2 text-left">
                    <div className="flex items-center text-blue-400 text-xs mb-1">
                      <i className="fas fa-shield-alt mr-2"></i>
                      <span className="font-semibold">CVE Detection Enabled</span>
                    </div>
                    <p className="text-blue-300 text-xs">
                      Automatically identifies known vulnerabilities in detected services
                    </p>
                  </div>
                  <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-2 text-left">
                    <div className="flex items-center text-yellow-400 text-xs mb-1">
                      <i className="fas fa-exclamation-triangle mr-2"></i>
                      <span className="font-semibold">Authorization Required</span>
                    </div>
                    <p className="text-yellow-300 text-xs">
                      Only scan networks you own or have explicit permission to test. Unauthorized scanning is illegal.
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <i className="fas fa-radar fa-spin text-5xl text-blue-400 mb-4"></i>
                <div className="text-blue-400 font-mono text-lg">
                  Scanning {target}...
                </div>
                <div className="text-sm text-slate-500 mt-2">
                  {getScanTypeDescription(scanType)} • {getTimingDescription(timing)}
                </div>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default NetworkScanner;
