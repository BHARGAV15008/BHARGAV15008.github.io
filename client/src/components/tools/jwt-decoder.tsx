import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { decodeJWT } from "@/lib/utils";

const JWTDecoder = () => {
  const [token, setToken] = useState("");
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState("");

  const handleDecode = () => {
    if (!token.trim()) {
      setError("Please enter a JWT token");
      return;
    }

    try {
      const decoded = decodeJWT(token);
      setResult(decoded);
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to decode JWT");
      setResult(null);
    }
  };

  return (
    <Card className="bg-cyber-light/50 backdrop-blur-sm border-slate-700">
      <CardContent className="p-6">
        <div className="flex items-center mb-4">
          <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center mr-3">
            <i className="fas fa-key text-blue-400"></i>
          </div>
          <h3 className="text-xl font-semibold">JWT Decoder</h3>
        </div>
        
        <p className="text-slate-400 mb-4">Decode and analyze JSON Web Tokens to understand their structure and claims.</p>
        
        <div className="space-y-3">
          <Textarea
            placeholder="Paste JWT token here..."
            value={token}
            onChange={(e) => setToken(e.target.value)}
            className="bg-cyber-darker border-slate-600 focus:border-matrix-green font-mono text-sm resize-none"
            rows={3}
          />
          <Button 
            onClick={handleDecode}
            className="w-full bg-matrix-green text-cyber-dark hover:bg-neon-cyan"
          >
            Decode Token
          </Button>
          <div className="bg-cyber-darker border border-slate-600 rounded-lg p-3 min-h-[200px]">
            {error && (
              <div className="text-red-400 text-sm font-mono">{error}</div>
            )}
            {result && (
              <div className="text-xs font-mono text-matrix-green">
                <div className="mb-3">
                  <div className="text-blue-400 font-semibold mb-1">HEADER:</div>
                  <pre className="whitespace-pre-wrap">{JSON.stringify(result.header, null, 2)}</pre>
                </div>
                <div className="mb-3">
                  <div className="text-green-400 font-semibold mb-1">PAYLOAD:</div>
                  <pre className="whitespace-pre-wrap">{JSON.stringify(result.payload, null, 2)}</pre>
                </div>
                <div>
                  <div className="text-yellow-400 font-semibold mb-1">SIGNATURE:</div>
                  <div className="break-all">{result.signature}</div>
                </div>
              </div>
            )}
            {!result && !error && (
              <div className="text-xs text-slate-500 font-mono">
                Decoded JWT will appear here...
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default JWTDecoder;
