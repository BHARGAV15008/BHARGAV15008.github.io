import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { generateSQLiPayload } from "@/lib/utils";

const SQLiGenerator = () => {
  const [dbType, setDbType] = useState("mysql");
  const [attackType, setAttackType] = useState("union-based");
  const [payload, setPayload] = useState("");

  const handleGenerate = () => {
    const generatedPayload = generateSQLiPayload(dbType, attackType);
    setPayload(generatedPayload);
  };

  return (
    <Card className="bg-cyber-light/50 backdrop-blur-sm border-slate-700">
      <CardContent className="p-6">
        <div className="flex items-center mb-4">
          <div className="w-10 h-10 bg-red-500/20 rounded-lg flex items-center justify-center mr-3">
            <i className="fas fa-database text-red-400"></i>
          </div>
          <h3 className="text-xl font-semibold">SQLi Payload Generator</h3>
        </div>
        
        <p className="text-slate-400 mb-4">Generate SQL injection payloads for penetration testing.</p>
        
        <div className="space-y-3">
          <Select value={dbType} onValueChange={setDbType}>
            <SelectTrigger className="bg-cyber-darker border-slate-600 focus:border-matrix-green">
              <SelectValue placeholder="Select database type" />
            </SelectTrigger>
            <SelectContent className="bg-cyber-darker border-slate-600">
              <SelectItem value="mysql">MySQL</SelectItem>
              <SelectItem value="postgresql">PostgreSQL</SelectItem>
              <SelectItem value="mssql">MSSQL</SelectItem>
              <SelectItem value="oracle">Oracle</SelectItem>
            </SelectContent>
          </Select>
          
          <Select value={attackType} onValueChange={setAttackType}>
            <SelectTrigger className="bg-cyber-darker border-slate-600 focus:border-matrix-green">
              <SelectValue placeholder="Select attack type" />
            </SelectTrigger>
            <SelectContent className="bg-cyber-darker border-slate-600">
              <SelectItem value="union-based">Union-based</SelectItem>
              <SelectItem value="boolean-based">Boolean-based</SelectItem>
              <SelectItem value="time-based">Time-based</SelectItem>
              <SelectItem value="error-based">Error-based</SelectItem>
            </SelectContent>
          </Select>
          
          <Button 
            onClick={handleGenerate}
            className="w-full bg-matrix-green text-cyber-dark hover:bg-neon-cyan"
          >
            Generate Payload
          </Button>
          
          <div className="bg-cyber-darker border border-slate-600 rounded-lg p-3 font-mono text-sm min-h-[80px]">
            {payload ? (
              <div className="text-red-400 break-all">{payload}</div>
            ) : (
              <div className="text-slate-500">Generated payload will appear here...</div>
            )}
          </div>
          
          {payload && (
            <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-3">
              <div className="flex items-center text-yellow-400 text-sm">
                <i className="fas fa-exclamation-triangle mr-2"></i>
                <span className="font-semibold">Warning:</span>
              </div>
              <p className="text-yellow-300 text-xs mt-1">
                Only use these payloads on systems you own or have explicit permission to test. 
                Unauthorized testing is illegal and unethical.
              </p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default SQLiGenerator;
