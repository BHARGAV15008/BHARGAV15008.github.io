import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { checkPasswordStrength } from "@/lib/utils";

const PasswordChecker = () => {
  const [password, setPassword] = useState("");
  const [analysis, setAnalysis] = useState<any>(null);

  useEffect(() => {
    if (password) {
      setAnalysis(checkPasswordStrength(password));
    } else {
      setAnalysis(null);
    }
  }, [password]);

  const getStrengthColor = (strength: string) => {
    switch (strength) {
      case "Strong": return "text-green-400";
      case "Medium": return "text-warning-orange";
      case "Weak": return "text-red-400";
      default: return "text-red-400";
    }
  };

  const getProgressColor = (strength: string) => {
    switch (strength) {
      case "Strong": return "bg-green-400";
      case "Medium": return "bg-warning-orange";
      case "Weak": return "bg-red-400";
      default: return "bg-red-400";
    }
  };

  return (
    <Card className="bg-cyber-light/50 backdrop-blur-sm border-slate-700">
      <CardContent className="p-6">
        <div className="flex items-center mb-4">
          <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center mr-3">
            <i className="fas fa-shield-alt text-green-400"></i>
          </div>
          <h3 className="text-xl font-semibold">Password Strength</h3>
        </div>
        
        <p className="text-slate-400 mb-4">Analyze password strength and security recommendations.</p>
        
        <div className="space-y-3">
          <Input
            type="password"
            placeholder="Enter password to analyze..."
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="bg-cyber-darker border-slate-600 focus:border-matrix-green"
          />
          <div className="bg-cyber-darker border border-slate-600 rounded-lg p-3">
            {analysis ? (
              <>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm">Strength:</span>
                  <span className={`text-sm font-semibold ${getStrengthColor(analysis.strength)}`}>
                    {analysis.strength}
                  </span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2 mb-3">
                  <div 
                    className={`h-2 rounded-full ${getProgressColor(analysis.strength)} transition-all duration-300`}
                    style={{ width: `${analysis.score}%` }}
                  ></div>
                </div>
                <ul className="text-xs text-slate-400 space-y-1">
                  <li>
                    <i className={`fas ${analysis.checks.length ? 'fa-check text-green-400' : 'fa-times text-red-400'} mr-2`}></i>
                    Minimum 12 characters {analysis.checks.length ? '✓' : '✗'}
                  </li>
                  <li>
                    <i className={`fas ${analysis.checks.uppercase ? 'fa-check text-green-400' : 'fa-times text-red-400'} mr-2`}></i>
                    Contains uppercase letters
                  </li>
                  <li>
                    <i className={`fas ${analysis.checks.lowercase ? 'fa-check text-green-400' : 'fa-times text-red-400'} mr-2`}></i>
                    Contains lowercase letters
                  </li>
                  <li>
                    <i className={`fas ${analysis.checks.numbers ? 'fa-check text-green-400' : 'fa-times text-red-400'} mr-2`}></i>
                    Contains numbers
                  </li>
                  <li>
                    <i className={`fas ${analysis.checks.special ? 'fa-check text-green-400' : 'fa-times text-red-400'} mr-2`}></i>
                    Contains special characters
                  </li>
                </ul>
              </>
            ) : (
              <div className="text-xs text-slate-500 font-mono">
                Enter a password to see strength analysis...
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PasswordChecker;
