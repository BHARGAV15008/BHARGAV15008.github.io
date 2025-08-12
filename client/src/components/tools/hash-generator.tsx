import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { generateHash } from "@/lib/utils";

const HashGenerator = () => {
  const [input, setInput] = useState("");
  const [algorithm, setAlgorithm] = useState("md5");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    if (!input.trim()) {
      setError("Please enter text to hash");
      return;
    }

    try {
      const hash = await generateHash(input, algorithm);
      setResult(hash);
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to generate hash");
      setResult("");
    }
  };

  return (
    <Card className="bg-cyber-light/50 backdrop-blur-sm border-slate-700">
      <CardContent className="p-6">
        <div className="flex items-center mb-4">
          <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center mr-3">
            <i className="fas fa-hashtag text-purple-400"></i>
          </div>
          <h3 className="text-xl font-semibold">Hash Generator</h3>
        </div>
        
        <p className="text-slate-400 mb-4">Generate MD5, SHA1, SHA256, and SHA512 hashes for any input text.</p>
        
        <div className="space-y-3">
          <Input
            placeholder="Enter text to hash..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="bg-cyber-darker border-slate-600 focus:border-matrix-green"
          />
          <Select value={algorithm} onValueChange={setAlgorithm}>
            <SelectTrigger className="bg-cyber-darker border-slate-600 focus:border-matrix-green">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-cyber-darker border-slate-600">
              <SelectItem value="md5">MD5</SelectItem>
              <SelectItem value="sha1">SHA1</SelectItem>
              <SelectItem value="sha256">SHA256</SelectItem>
              <SelectItem value="sha512">SHA512</SelectItem>
            </SelectContent>
          </Select>
          <Button 
            onClick={handleGenerate}
            className="w-full bg-matrix-green text-cyber-dark hover:bg-neon-cyan"
          >
            Generate Hash
          </Button>
          <div className="bg-cyber-darker border border-slate-600 rounded-lg p-3 font-mono text-sm break-all">
            {error && <div className="text-red-400">{error}</div>}
            {result && <div className="text-matrix-green">{result}</div>}
            {!result && !error && (
              <div className="text-slate-500">Hash output will appear here...</div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default HashGenerator;
