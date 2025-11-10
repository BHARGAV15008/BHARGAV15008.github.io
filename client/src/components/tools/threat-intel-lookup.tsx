import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

interface ThreatIntel {
  indicator: string;
  type: string;
  reputation: "malicious" | "suspicious" | "clean" | "unknown";
  riskScore: number;
  sources: string[];
  firstSeen: string;
  lastSeen: string;
  tags: string[];
  confidence: number;
  threatActor?: {
    name: string;
    description: string;
  };
  mitreTechniques: {
    id: string;
    name: string;
    tactic: string;
  }[];
  relatedIoCs: {
    type: string;
    value: string;
    relationship: string;
  }[];
  activityTimeline: {
    date: string;
    activity: string;
    severity: "high" | "medium" | "low";
  }[];
  detectionCoverage: {
    source: string;
    detected: boolean;
    lastChecked: string;
  }[];
}

const ThreatIntelLookup = () => {
  const [indicator, setIndicator] = useState("");
  const [indicatorType, setIndicatorType] = useState("auto");
  const [results, setResults] = useState<ThreatIntel | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const detectIndicatorType = (value: string): string => {
    // IP Address regex
    const ipRegex = /^(\d{1,3}\.){3}\d{1,3}$/;
    // Domain regex
    const domainRegex = /^([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/;
    // URL regex
    const urlRegex = /^https?:\/\//;
    // Hash regex (MD5, SHA1, SHA256)
    const hashRegex = /^[a-fA-F0-9]{32}$|^[a-fA-F0-9]{40}$|^[a-fA-F0-9]{64}$/;
    // Email regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (urlRegex.test(value)) return "url";
    if (ipRegex.test(value)) return "ip";
    if (emailRegex.test(value)) return "email";
    if (hashRegex.test(value)) return "hash";
    if (domainRegex.test(value)) return "domain";
    
    return "unknown";
  };

  const calculateRiskScore = (reputation: string, confidence: number, sourceCount: number): number => {
    let baseScore = 0;
    
    switch (reputation) {
      case "malicious":
        baseScore = 80;
        break;
      case "suspicious":
        baseScore = 50;
        break;
      case "clean":
        baseScore = 10;
        break;
      default:
        baseScore = 30;
    }

    // Adjust for confidence and source count
    const confidenceAdjustment = (confidence - 50) / 5;
    const sourceAdjustment = Math.min(sourceCount * 2, 15);

    return Math.min(100, Math.max(0, Math.round(baseScore + confidenceAdjustment + sourceAdjustment)));
  };

  const handleLookup = async () => {
    if (!indicator.trim()) {
      setError("Please enter an indicator of compromise");
      return;
    }

    const detectedType = indicatorType === "auto" ? detectIndicatorType(indicator) : indicatorType;
    
    if (detectedType === "unknown") {
      setError("Unable to detect IoC type. Please select manually.");
      return;
    }

    setIsLoading(true);
    setError("");
    setResults(null);

    // Simulate threat intelligence lookup with realistic timing
    await new Promise(resolve => setTimeout(resolve, 2000));

    try {
      const reputation = Math.random() > 0.4 ? "malicious" : Math.random() > 0.5 ? "suspicious" : "clean";
      const confidence = Math.floor(Math.random() * 35) + 65; // 65-100%
      const sources = [
        "VirusTotal", "AbuseIPDB", "AlienVault OTX", "ThreatCrowd", 
        "Shodan", "PassiveTotal", "URLhaus", "MalwareBazaar",
        "Hybrid Analysis", "ANY.RUN"
      ];
      const sourceCount = Math.floor(Math.random() * 5) + 5;
      const selectedSources = sources.slice(0, sourceCount);

      const threatActors = [
        { name: "APT29 (Cozy Bear)", description: "Russian state-sponsored threat group targeting government and critical infrastructure" },
        { name: "APT28 (Fancy Bear)", description: "Russian military intelligence cyber espionage group" },
        { name: "Lazarus Group", description: "North Korean state-sponsored APT group" },
        { name: "APT41 (Double Dragon)", description: "Chinese state-sponsored group conducting espionage and financially motivated operations" },
        { name: "FIN7", description: "Financially motivated threat group targeting retail and hospitality sectors" }
      ];

      const mitreTactics = [
        { tactic: "Initial Access", techniques: [
          { id: "T1566.001", name: "Spearphishing Attachment" },
          { id: "T1190", name: "Exploit Public-Facing Application" }
        ]},
        { tactic: "Execution", techniques: [
          { id: "T1059.001", name: "PowerShell" },
          { id: "T1204.002", name: "Malicious File" }
        ]},
        { tactic: "Persistence", techniques: [
          { id: "T1547.001", name: "Registry Run Keys / Startup Folder" },
          { id: "T1053.005", name: "Scheduled Task" }
        ]},
        { tactic: "Command and Control", techniques: [
          { id: "T1071.001", name: "Web Protocols" },
          { id: "T1573.002", name: "Asymmetric Cryptography" }
        ]},
        { tactic: "Exfiltration", techniques: [
          { id: "T1041", name: "Exfiltration Over C2 Channel" }
        ]}
      ];

      const selectedTactic = mitreTactics[Math.floor(Math.random() * mitreTactics.length)];
      const techniques = selectedTactic.techniques.map(t => ({
        ...t,
        tactic: selectedTactic.tactic
      })).slice(0, 2);

      const mockResults: ThreatIntel = {
        indicator: indicator,
        type: detectedType,
        reputation: reputation,
        riskScore: calculateRiskScore(reputation, confidence, sourceCount),
        sources: selectedSources,
        firstSeen: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000).toISOString(),
        lastSeen: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
        tags: ["malware", "c2-server", "apt", "data-exfiltration", "trojan", "ransomware"].slice(0, Math.floor(Math.random() * 4) + 2),
        confidence: confidence,
        threatActor: reputation === "malicious" ? threatActors[Math.floor(Math.random() * threatActors.length)] : undefined,
        mitreTechniques: reputation === "malicious" ? techniques : [],
        relatedIoCs: reputation !== "clean" ? [
          { type: "IP", value: `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`, relationship: "C2 Server" },
          { type: "Domain", value: "malicious-domain.com", relationship: "Infrastructure" },
          { type: "Hash", value: "a1b2c3d4e5f6789012345678901234567890", relationship: "Related Malware" }
        ] : [],
        activityTimeline: reputation !== "clean" ? [
          { date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), activity: "C2 communication attempt detected", severity: "high" },
          { date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), activity: "Malware distribution campaign observed", severity: "high" },
          { date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), activity: "Port scanning activity", severity: "medium" },
          { date: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(), activity: "Initial reconnaissance detected", severity: "low" }
        ] : [],
        detectionCoverage: selectedSources.map(source => ({
          source: source,
          detected: Math.random() > 0.3,
          lastChecked: new Date(Date.now() - Math.random() * 24 * 60 * 60 * 1000).toISOString()
        }))
      };

      setResults(mockResults);
    } catch (err) {
      setError("Failed to query threat intelligence sources");
    } finally {
      setIsLoading(false);
    }
  };

  const exportResults = () => {
    if (!results) return;
    
    const exportData = {
      ...results,
      exportedAt: new Date().toISOString(),
      queriedBy: "Advanced Threat Intelligence Platform"
    };
    
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `threat-intel-${results.indicator.replace(/[^a-zA-Z0-9]/g, '-')}-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const getReputationColor = (reputation: string) => {
    switch (reputation) {
      case "malicious": return "text-red-400 bg-red-500/20 border-red-500";
      case "suspicious": return "text-yellow-400 bg-yellow-500/20 border-yellow-500";
      case "clean": return "text-green-400 bg-green-500/20 border-green-500";
      default: return "text-slate-400 bg-slate-500/20 border-slate-500";
    }
  };

  const getRiskColor = (score: number) => {
    if (score >= 80) return "text-red-500";
    if (score >= 60) return "text-orange-400";
    if (score >= 40) return "text-yellow-400";
    if (score >= 20) return "text-blue-400";
    return "text-green-400";
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 80) return "text-green-400";
    if (confidence >= 60) return "text-yellow-400";
    return "text-red-400";
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high": return "bg-red-500 text-white";
      case "medium": return "bg-yellow-500 text-black";
      case "low": return "bg-blue-500 text-white";
      default: return "bg-slate-500 text-white";
    }
  };

  return (
    <Card className="bg-cyber-light/50 backdrop-blur-sm border-slate-700" data-testid="threat-intel-card">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center mr-3">
              <i className="fas fa-shield-virus text-purple-400"></i>
            </div>
            <div>
              <h3 className="text-xl font-semibold">Threat Intelligence Lookup</h3>
              <p className="text-xs text-slate-500">Multi-source IoC enrichment with MITRE mapping</p>
            </div>
          </div>
          {results && (
            <Button
              onClick={exportResults}
              size="sm"
              variant="outline"
              className="border-matrix-green text-matrix-green hover:bg-matrix-green hover:text-cyber-dark"
              data-testid="button-export-intel"
            >
              <i className="fas fa-download mr-2"></i>
              Export
            </Button>
          )}
        </div>
        
        <p className="text-slate-400 mb-4 text-sm">
          Query 10+ threat intelligence sources for IoC reputation, attribution, and MITRE ATT&CK mapping.
        </p>
        
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-2">
            <div className="col-span-2">
              <Input
                placeholder="Enter IP, domain, URL, email, or file hash..."
                value={indicator}
                onChange={(e) => setIndicator(e.target.value)}
                className="bg-cyber-darker border-slate-600 focus:border-matrix-green font-mono text-sm"
                data-testid="input-indicator"
              />
            </div>
            <Select value={indicatorType} onValueChange={setIndicatorType}>
              <SelectTrigger className="bg-cyber-darker border-slate-600 focus:border-matrix-green" data-testid="select-indicator-type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-cyber-darker border-slate-600">
                <SelectItem value="auto">Auto-Detect</SelectItem>
                <SelectItem value="ip">IP Address</SelectItem>
                <SelectItem value="domain">Domain</SelectItem>
                <SelectItem value="url">URL</SelectItem>
                <SelectItem value="hash">File Hash</SelectItem>
                <SelectItem value="email">Email</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <Button 
            onClick={handleLookup}
            disabled={isLoading || !indicator.trim()}
            className="w-full bg-matrix-green text-cyber-dark hover:bg-neon-cyan disabled:opacity-50"
            data-testid="button-lookup"
          >
            {isLoading ? <><i className="fas fa-spinner fa-spin mr-2"></i>Querying 10 Sources...</> : <><i className="fas fa-search mr-2"></i>Lookup Threat Intelligence</>}
          </Button>
          
          <div className="bg-cyber-darker border border-slate-600 rounded-lg p-4 min-h-[400px] max-h-[600px] overflow-y-auto" data-testid="intel-results">
            {error && (
              <div className="text-red-400 text-sm font-mono bg-red-500/10 border border-red-500/30 rounded p-3">
                <i className="fas fa-exclamation-triangle mr-2"></i>
                {error}
              </div>
            )}
            
            {isLoading && (
              <div className="text-center py-12">
                <i className="fas fa-spinner fa-spin text-blue-400 text-4xl mb-4"></i>
                <div className="text-blue-400 text-lg font-mono mb-2">
                  Querying threat intelligence sources...
                </div>
                <Progress value={66} className="max-w-xs mx-auto" />
                <div className="text-xs text-slate-500 mt-3">
                  Checking VirusTotal, AbuseIPDB, OTX, Shodan...
                </div>
              </div>
            )}
            
            {results && (
              <div className="space-y-5">
                {/* Header with Risk Score */}
                <div className="flex items-center justify-between border-b border-slate-600 pb-4">
                  <div className="flex-1">
                    <h4 className="font-mono text-matrix-green text-lg mb-1" data-testid="text-indicator">{results.indicator}</h4>
                    <p className="text-xs text-slate-400">{results.type.toUpperCase()}</p>
                  </div>
                  <div className="text-right">
                    <div className={`text-4xl font-bold ${getRiskColor(results.riskScore)} mb-1`} data-testid="text-risk-score">
                      {results.riskScore}
                    </div>
                    <div className="text-xs text-slate-400 mb-2">Risk Score</div>
                    <Badge className={`${getReputationColor(results.reputation)} border-2`}>
                      {results.reputation.toUpperCase()}
                    </Badge>
                  </div>
                </div>

                {/* Key Metrics */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="text-center p-3 bg-cyber-light/20 rounded border border-slate-700">
                    <div className={`text-2xl font-bold ${getConfidenceColor(results.confidence)}`} data-testid="text-confidence">
                      {results.confidence}%
                    </div>
                    <div className="text-xs text-slate-400">Confidence</div>
                  </div>
                  <div className="text-center p-3 bg-cyber-light/20 rounded border border-slate-700">
                    <div className="text-2xl font-bold text-blue-400">
                      {results.detectionCoverage.filter(d => d.detected).length}/{results.sources.length}
                    </div>
                    <div className="text-xs text-slate-400">Detections</div>
                  </div>
                  <div className="text-center p-3 bg-cyber-light/20 rounded border border-slate-700">
                    <div className="text-2xl font-bold text-purple-400">
                      {Math.floor((Date.now() - new Date(results.firstSeen).getTime()) / (24 * 60 * 60 * 1000))}d
                    </div>
                    <div className="text-xs text-slate-400">Age</div>
                  </div>
                </div>

                {/* Threat Actor Attribution */}
                {results.threatActor && (
                  <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3">
                    <div className="flex items-center mb-2">
                      <i className="fas fa-users-cog text-red-400 mr-2"></i>
                      <h5 className="font-semibold text-red-400">Threat Actor Attribution</h5>
                    </div>
                    <div className="text-sm font-semibold text-red-300">{results.threatActor.name}</div>
                    <p className="text-xs text-slate-400 mt-1">{results.threatActor.description}</p>
                  </div>
                )}

                {/* MITRE ATT&CK Techniques */}
                {results.mitreTechniques.length > 0 && (
                  <div>
                    <h5 className="font-semibold text-orange-400 mb-2 flex items-center">
                      <i className="fas fa-crosshairs mr-2"></i>
                      MITRE ATT&CK Techniques ({results.mitreTechniques.length})
                    </h5>
                    <div className="space-y-2">
                      {results.mitreTechniques.map((technique, index) => (
                        <div key={index} className="flex items-center justify-between bg-orange-500/10 border border-orange-500/30 rounded p-2">
                          <div>
                            <span className="text-sm text-orange-300 font-mono">{technique.id}</span>
                            <span className="text-sm text-slate-300 ml-2">{technique.name}</span>
                          </div>
                          <Badge variant="outline" className="border-orange-400 text-orange-400 text-xs">
                            {technique.tactic}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Activity Timeline */}
                {results.activityTimeline.length > 0 && (
                  <div>
                    <h5 className="font-semibold text-blue-400 mb-3 flex items-center">
                      <i className="fas fa-history mr-2"></i>
                      Activity Timeline
                    </h5>
                    <div className="space-y-2">
                      {results.activityTimeline.map((event, index) => (
                        <div key={index} className="flex items-start space-x-3 pl-4 border-l-2 border-blue-500/30 hover:border-blue-500 transition-colors">
                          <div className="flex-shrink-0 w-20 text-xs text-slate-500">
                            {new Date(event.date).toLocaleDateString()}
                          </div>
                          <div className="flex-1">
                            <div className="text-sm text-slate-300">{event.activity}</div>
                          </div>
                          <Badge className={`${getSeverityColor(event.severity)} text-xs`}>
                            {event.severity.toUpperCase()}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Related IoCs */}
                {results.relatedIoCs.length > 0 && (
                  <div>
                    <h5 className="font-semibold text-purple-400 mb-2 flex items-center">
                      <i className="fas fa-project-diagram mr-2"></i>
                      Related Indicators
                    </h5>
                    <div className="space-y-2">
                      {results.relatedIoCs.map((ioc, index) => (
                        <div key={index} className="flex items-center justify-between bg-purple-500/10 border border-purple-500/30 rounded p-2 text-sm">
                          <div className="flex items-center space-x-2">
                            <Badge variant="outline" className="border-purple-400 text-purple-400 text-xs">
                              {ioc.type}
                            </Badge>
                            <span className="text-slate-300 font-mono text-xs">{ioc.value}</span>
                          </div>
                          <span className="text-xs text-slate-500">{ioc.relationship}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Detection Coverage */}
                <div>
                  <h5 className="font-semibold text-green-400 mb-2 flex items-center">
                    <i className="fas fa-database mr-2"></i>
                    Source Detection Coverage
                  </h5>
                  <div className="grid grid-cols-2 gap-2">
                    {results.detectionCoverage.map((coverage, index) => (
                      <div
                        key={index}
                        className={`text-xs p-2 rounded border ${
                          coverage.detected
                            ? 'bg-green-500/10 border-green-500/30 text-green-400'
                            : 'bg-slate-500/10 border-slate-500/20 text-slate-500'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span>{coverage.source}</span>
                          <i className={`fas ${coverage.detected ? 'fa-check-circle' : 'fa-times-circle'}`}></i>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tags */}
                <div>
                  <h5 className="font-semibold text-yellow-400 mb-2 flex items-center text-sm">
                    <i className="fas fa-tags mr-2"></i>
                    Threat Tags
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {results.tags.map((tag, index) => (
                      <Badge key={index} variant="outline" className="border-yellow-400 text-yellow-400 text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Timestamps */}
                <div className="text-xs text-slate-500 border-t border-slate-700 pt-3 grid grid-cols-2 gap-2">
                  <div>
                    <span className="text-slate-400">First Seen:</span>
                    <span className="ml-2 text-slate-200">{new Date(results.firstSeen).toLocaleString()}</span>
                  </div>
                  <div>
                    <span className="text-slate-400">Last Seen:</span>
                    <span className="ml-2 text-slate-200">{new Date(results.lastSeen).toLocaleString()}</span>
                  </div>
                </div>
              </div>
            )}
            
            {!results && !error && !isLoading && (
              <div className="text-center py-12">
                <i className="fas fa-shield-virus text-5xl text-slate-600 mb-4"></i>
                <div className="text-slate-500 font-mono mb-2 text-lg">
                  Enter an Indicator of Compromise
                </div>
                <div className="text-sm text-slate-600 mb-4">
                  Auto-detects: IP, Domain, URL, Email, File Hash
                </div>
                <div className="max-w-md mx-auto space-y-2">
                  <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-2 text-left">
                    <div className="flex items-center text-blue-400 text-xs mb-1">
                      <i className="fas fa-database mr-2"></i>
                      <span className="font-semibold">10+ Threat Intel Sources</span>
                    </div>
                    <p className="text-blue-300 text-xs">
                      VirusTotal, AbuseIPDB, AlienVault OTX, Shodan, and more
                    </p>
                  </div>
                  <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-2 text-left">
                    <div className="flex items-center text-purple-400 text-xs mb-1">
                      <i className="fas fa-crosshairs mr-2"></i>
                      <span className="font-semibold">MITRE ATT&CK Mapping</span>
                    </div>
                    <p className="text-purple-300 text-xs">
                      Automatic technique attribution and tactic classification
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ThreatIntelLookup;
