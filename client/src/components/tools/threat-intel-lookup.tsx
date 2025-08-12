import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface ThreatIntel {
  indicator: string;
  type: string;
  reputation: "malicious" | "suspicious" | "clean" | "unknown";
  sources: string[];
  firstSeen: string;
  lastSeen: string;
  tags: string[];
  confidence: number;
}

const ThreatIntelLookup = () => {
  const [indicator, setIndicator] = useState("");
  const [indicatorType, setIndicatorType] = useState("ip");
  const [results, setResults] = useState<ThreatIntel | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLookup = async () => {
    if (!indicator.trim()) {
      setError("Please enter an indicator");
      return;
    }

    setIsLoading(true);
    setError("");
    setResults(null);

    // Simulate threat intelligence lookup
    await new Promise(resolve => setTimeout(resolve, 1500));

    try {
      // Simulate threat intel data
      const mockResults: ThreatIntel = {
        indicator: indicator,
        type: indicatorType,
        reputation: Math.random() > 0.3 ? "malicious" : "suspicious",
        sources: ["VirusTotal", "ThreatCrowd", "OTX", "Shodan", "PassiveTotal"],
        firstSeen: "2024-11-15T10:30:00Z",
        lastSeen: "2024-12-10T14:22:00Z",
        tags: ["trojan", "botnet", "apt29", "lateral-movement"],
        confidence: Math.floor(Math.random() * 40) + 60 // 60-100%
      };

      setResults(mockResults);
    } catch (err) {
      setError("Failed to lookup threat intelligence");
    } finally {
      setIsLoading(false);
    }
  };

  const getReputationColor = (reputation: string) => {
    switch (reputation) {
      case "malicious": return "text-red-400 bg-red-500/20";
      case "suspicious": return "text-yellow-400 bg-yellow-500/20";
      case "clean": return "text-green-400 bg-green-500/20";
      default: return "text-slate-400 bg-slate-500/20";
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 80) return "text-green-400";
    if (confidence >= 60) return "text-yellow-400";
    return "text-red-400";
  };

  return (
    <Card className="bg-cyber-light/50 backdrop-blur-sm border-slate-700">
      <CardContent className="p-6">
        <div className="flex items-center mb-4">
          <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center mr-3">
            <i className="fas fa-shield-virus text-purple-400"></i>
          </div>
          <h3 className="text-xl font-semibold">Threat Intelligence Lookup</h3>
        </div>
        
        <p className="text-slate-400 mb-4">
          Query multiple threat intelligence sources for IoC reputation and context.
        </p>
        
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-2">
            <div className="col-span-2">
              <Input
                placeholder="Enter IP, domain, URL, or file hash..."
                value={indicator}
                onChange={(e) => setIndicator(e.target.value)}
                className="bg-cyber-darker border-slate-600 focus:border-matrix-green"
              />
            </div>
            <Select value={indicatorType} onValueChange={setIndicatorType}>
              <SelectTrigger className="bg-cyber-darker border-slate-600 focus:border-matrix-green">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-cyber-darker border-slate-600">
                <SelectItem value="ip">IP Address</SelectItem>
                <SelectItem value="domain">Domain</SelectItem>
                <SelectItem value="url">URL</SelectItem>
                <SelectItem value="hash">File Hash</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <Button 
            onClick={handleLookup}
            disabled={isLoading || !indicator.trim()}
            className="w-full bg-matrix-green text-cyber-dark hover:bg-neon-cyan disabled:opacity-50"
          >
            {isLoading ? "Querying Sources..." : "Lookup Threat Intelligence"}
          </Button>
          
          <div className="bg-cyber-darker border border-slate-600 rounded-lg p-4 min-h-48">
            {error && (
              <div className="text-red-400 text-sm font-mono">{error}</div>
            )}
            
            {isLoading && (
              <div className="text-center py-8">
                <i className="fas fa-spinner fa-spin text-blue-400 text-2xl mb-3"></i>
                <div className="text-blue-400 text-sm font-mono">
                  Querying threat intelligence sources...
                </div>
              </div>
            )}
            
            {results && (
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-center justify-between border-b border-slate-600 pb-3">
                  <div>
                    <h4 className="font-mono text-matrix-green">{results.indicator}</h4>
                    <p className="text-xs text-slate-400">{results.type.toUpperCase()}</p>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-semibold ${getReputationColor(results.reputation)}`}>
                    {results.reputation.toUpperCase()}
                  </div>
                </div>

                {/* Key Metrics */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-cyber-light/30 rounded">
                    <div className={`text-2xl font-bold ${getConfidenceColor(results.confidence)}`}>
                      {results.confidence}%
                    </div>
                    <div className="text-xs text-slate-400">Confidence</div>
                  </div>
                  <div className="text-center p-3 bg-cyber-light/30 rounded">
                    <div className="text-2xl font-bold text-blue-400">
                      {results.sources.length}
                    </div>
                    <div className="text-xs text-slate-400">Sources</div>
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-3 text-xs">
                  <div>
                    <span className="text-slate-400">First Seen:</span>
                    <span className="ml-2 text-slate-200">{new Date(results.firstSeen).toLocaleDateString()}</span>
                  </div>
                  <div>
                    <span className="text-slate-400">Last Seen:</span>
                    <span className="ml-2 text-slate-200">{new Date(results.lastSeen).toLocaleDateString()}</span>
                  </div>
                  <div>
                    <span className="text-slate-400">Sources:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {results.sources.map((source, index) => (
                        <span key={index} className="px-2 py-1 bg-blue-500/20 text-blue-400 rounded text-xs">
                          {source}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="text-slate-400">Tags:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {results.tags.map((tag, index) => (
                        <span key={index} className="px-2 py-1 bg-red-500/20 text-red-400 rounded text-xs">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            {!results && !error && !isLoading && (
              <div className="text-xs text-slate-500 font-mono text-center py-8">
                Enter an IoC and click "Lookup Threat Intelligence"
                <br />
                <span className="text-blue-400 mt-2 block">
                  Supports: IP addresses, domains, URLs, and file hashes
                </span>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ThreatIntelLookup;