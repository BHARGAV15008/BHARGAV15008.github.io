import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";

interface ForensicsResult {
  timestamp: string;
  artifact: string;
  value: string;
  source: string;
  significance: "high" | "medium" | "low";
}

const ForensicsToolkit = () => {
  const [tool, setTool] = useState("registry");
  const [target, setTarget] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<ForensicsResult[]>([]);

  const runForensicsAnalysis = async () => {
    if (!target.trim()) return;

    setIsAnalyzing(true);
    setResults([]);

    await new Promise(resolve => setTimeout(resolve, 2000));

    // Generate mock forensics data based on tool type
    let mockResults: ForensicsResult[] = [];

    switch (tool) {
      case "registry":
        mockResults = [
          {
            timestamp: "2024-12-10 14:30:25",
            artifact: "Recent Documents",
            value: "C:\\Users\\victim\\Documents\\sensitive_data.xlsx",
            source: "HKEY_CURRENT_USER\\Software\\Microsoft\\Office\\16.0\\Excel\\User MRU\\ADAL_*",
            significance: "high"
          },
          {
            timestamp: "2024-12-10 14:28:12",
            artifact: "USB Device Connection",
            value: "VID_1234&PID_5678 - Kingston DataTraveler",
            source: "HKEY_LOCAL_MACHINE\\SYSTEM\\CurrentControlSet\\Enum\\USBSTOR",
            significance: "medium"
          },
          {
            timestamp: "2024-12-10 14:25:07",
            artifact: "Network Connection",
            value: "192.168.1.100:4444 - Suspicious outbound connection",
            source: "HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\NetworkList\\Profiles",
            significance: "high"
          }
        ];
        break;
      
      case "memory":
        mockResults = [
          {
            timestamp: "2024-12-10 14:30:25",
            artifact: "Injected Process",
            value: "explorer.exe (PID: 1234) - Code injection detected",
            source: "Memory Analysis - Malfind",
            significance: "high"
          },
          {
            timestamp: "2024-12-10 14:29:18",
            artifact: "Network Socket",
            value: "TCP 192.168.1.100:4444 -> 10.0.0.1:8080",
            source: "Memory Analysis - Netscan",
            significance: "high"
          },
          {
            timestamp: "2024-12-10 14:28:45",
            artifact: "Suspicious String",
            value: "cmd.exe /c powershell -enc base64_payload",
            source: "Memory Analysis - Strings",
            significance: "medium"
          }
        ];
        break;

      case "timeline":
        mockResults = [
          {
            timestamp: "2024-12-10 14:32:15",
            artifact: "File Creation",
            value: "C:\\Windows\\Temp\\malware.exe",
            source: "$MFT - NTFS Master File Table",
            significance: "high"
          },
          {
            timestamp: "2024-12-10 14:31:22",
            artifact: "Process Execution",
            value: "powershell.exe -ExecutionPolicy Bypass -File evil.ps1",
            source: "Windows Event Log - Security 4688",
            significance: "high"
          },
          {
            timestamp: "2024-12-10 14:30:18",
            artifact: "Network Access",
            value: "First DNS query to malicious-domain.com",
            source: "DNS Cache / Network Logs",
            significance: "medium"
          }
        ];
        break;
    }

    setResults(mockResults);
    setIsAnalyzing(false);
  };

  const getSignificanceColor = (significance: string) => {
    switch (significance) {
      case "high": return "text-red-400 bg-red-500/20";
      case "medium": return "text-yellow-400 bg-yellow-500/20";
      case "low": return "text-blue-400 bg-blue-500/20";
      default: return "text-slate-400 bg-slate-500/20";
    }
  };

  const getToolDescription = (toolType: string) => {
    switch (toolType) {
      case "registry": return "Analyze Windows Registry for artifacts, persistence mechanisms, and user activity";
      case "memory": return "Examine memory dumps for injected code, network connections, and running processes";
      case "timeline": return "Create forensic timeline from multiple sources (MFT, logs, prefetch, etc.)";
      default: return "Select a forensics tool to begin analysis";
    }
  };

  return (
    <Card className="bg-cyber-light/50 backdrop-blur-sm border-slate-700 col-span-2">
      <CardContent className="p-6">
        <div className="flex items-center mb-4">
          <div className="w-10 h-10 bg-indigo-500/20 rounded-lg flex items-center justify-center mr-3">
            <i className="fas fa-search text-indigo-400"></i>
          </div>
          <h3 className="text-xl font-semibold">Digital Forensics Toolkit</h3>
        </div>
        
        <p className="text-slate-400 mb-4">
          Advanced digital forensics tools for incident response and malware analysis.
        </p>
        
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Select value={tool} onValueChange={setTool}>
              <SelectTrigger className="bg-cyber-darker border-slate-600 focus:border-matrix-green">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-cyber-darker border-slate-600">
                <SelectItem value="registry">Registry Analysis</SelectItem>
                <SelectItem value="memory">Memory Forensics</SelectItem>
                <SelectItem value="timeline">Timeline Analysis</SelectItem>
              </SelectContent>
            </Select>
            
            <Input
              placeholder="Evidence path or identifier..."
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              className="bg-cyber-darker border-slate-600 focus:border-matrix-green"
            />
          </div>

          <div className="text-xs text-slate-500 bg-cyber-light/10 rounded p-2">
            {getToolDescription(tool)}
          </div>
          
          <Button 
            onClick={runForensicsAnalysis}
            disabled={isAnalyzing || !target.trim()}
            className="w-full bg-matrix-green text-cyber-dark hover:bg-neon-cyan disabled:opacity-50"
          >
            {isAnalyzing ? "Analyzing Evidence..." : "Run Forensics Analysis"}
          </Button>
          
          <div className="bg-cyber-darker border border-slate-600 rounded-lg p-4 max-h-96 overflow-y-auto">
            {results.length > 0 ? (
              <div className="space-y-3">
                <div className="text-xs font-mono text-matrix-green mb-4 border-b border-slate-600 pb-2">
                  <div className="grid grid-cols-5 gap-2 font-semibold">
                    <span>TIMESTAMP</span>
                    <span>ARTIFACT</span>
                    <span>VALUE</span>
                    <span>SOURCE</span>
                    <span>PRIORITY</span>
                  </div>
                </div>
                {results.map((result, index) => (
                  <div key={index} className="text-xs font-mono hover:bg-cyber-light/10 rounded p-2 transition-colors">
                    <div className="grid grid-cols-5 gap-2 items-start">
                      <span className="text-blue-400">{result.timestamp}</span>
                      <span className="text-green-400">{result.artifact}</span>
                      <span className="text-slate-300 break-all" title={result.value}>{result.value}</span>
                      <span className="text-purple-400 break-all" title={result.source}>{result.source}</span>
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${getSignificanceColor(result.significance)}`}>
                        {result.significance.toUpperCase()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : !isAnalyzing ? (
              <div className="text-center py-12">
                <i className="fas fa-fingerprint text-4xl text-indigo-400 mb-4"></i>
                <div className="text-slate-500 font-mono mb-2">
                  Ready for forensics analysis
                </div>
                <div className="text-xs text-slate-600">
                  Select analysis tool and evidence source
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <i className="fas fa-cog fa-spin text-4xl text-blue-400 mb-4"></i>
                <div className="text-blue-400 font-mono">
                  Analyzing digital evidence...
                </div>
              </div>
            )}
          </div>

          <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-3">
            <div className="flex items-center text-blue-400 text-sm">
              <i className="fas fa-info-circle mr-2"></i>
              <span className="font-semibold">Chain of Custody</span>
            </div>
            <p className="text-blue-300 text-xs mt-1">
              Ensure proper evidence handling and documentation for legal proceedings.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ForensicsToolkit;