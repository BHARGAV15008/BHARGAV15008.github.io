import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { encodeBase64, decodeBase64 } from "@/lib/utils";

const Base64Encoder = () => {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const handleEncode = () => {
    if (!input.trim()) {
      setError("Please enter text to encode");
      return;
    }

    try {
      const encoded = encodeBase64(input);
      setResult(encoded);
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to encode");
      setResult("");
    }
  };

  const handleDecode = () => {
    if (!input.trim()) {
      setError("Please enter text to decode");
      return;
    }

    try {
      const decoded = decodeBase64(input);
      setResult(decoded);
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to decode");
      setResult("");
    }
  };

  return (
    <Card className="bg-cyber-light/50 backdrop-blur-sm border-slate-700">
      <CardContent className="p-6">
        <div className="flex items-center mb-4">
          <div className="w-10 h-10 bg-cyan-500/20 rounded-lg flex items-center justify-center mr-3">
            <i className="fas fa-code text-cyan-400"></i>
          </div>
          <h3 className="text-xl font-semibold">Base64 Encode/Decode</h3>
        </div>
        
        <p className="text-slate-400 mb-4">Encode and decode Base64 strings for data obfuscation analysis.</p>
        
        <div className="space-y-3">
          <Textarea
            placeholder="Enter text to encode/decode..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="bg-cyber-darker border-slate-600 focus:border-matrix-green font-mono text-sm resize-none"
            rows={3}
          />
          <div className="flex gap-2">
            <Button 
              onClick={handleEncode}
              className="flex-1 bg-matrix-green text-cyber-dark hover:bg-neon-cyan"
            >
              Encode
            </Button>
            <Button 
              onClick={handleDecode}
              className="flex-1 bg-blue-500 text-white hover:bg-blue-600"
            >
              Decode
            </Button>
          </div>
          <div className="bg-cyber-darker border border-slate-600 rounded-lg p-3 font-mono text-sm min-h-[80px]">
            {error && <div className="text-red-400">{error}</div>}
            {result && <div className="text-matrix-green break-all">{result}</div>}
            {!result && !error && (
              <div className="text-slate-500">Result will appear here...</div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default Base64Encoder;
