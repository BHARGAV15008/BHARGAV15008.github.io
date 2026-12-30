import { useMemo, useState } from "react";
import { ShieldCheck, RefreshCw, Copy, Eye, EyeOff, Check, X } from "lucide-react";
import { checkPasswordStrength } from "@/src/lib/security";
import { copyToClipboard, generateStrongPassword } from "@/src/lib/utils";
import { useToast } from "@/src/components/ui/ToastProvider";

export function PasswordChecker() {
  const { toast } = useToast();
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);

  const analysis = useMemo(
    () => (password ? checkPasswordStrength(password) : null),
    [password],
  );

  const handleGenerate = () => {
    const generated = generateStrongPassword({
      length: 20,
      uppercase: true,
      lowercase: true,
      numbers: true,
      symbols: true,
    });
    setPassword(generated);
    setVisible(true);
  };

  const barColor =
    analysis?.strength === "Very Strong" || analysis?.strength === "Strong"
      ? "bg-emerald-500"
      : analysis?.strength === "Moderate"
      ? "bg-amber-400"
      : "bg-rose-500";

  return (
    <article className="surface-panel rounded-2xl p-6 flex flex-col">
      <div className="flex items-start justify-between gap-2 mb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 shrink-0">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-100">Password Auditor</h3>
            <p className="text-xs text-slate-400">Shannon entropy, crack estimates & CSPRNG generator</p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleGenerate}
          className="inline-flex items-center gap-1 text-xs font-medium text-emerald-400 hover:text-emerald-300 whitespace-nowrap shrink-0"
        >
          <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
          Generate
        </button>
      </div>

      <div className="space-y-3 flex-1 flex flex-col">
        <div className="relative flex items-center">
          <label className="sr-only" htmlFor="password-audit-input">Password to audit</label>
          <input
            id="password-audit-input"
            type={visible ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password to audit locally..."
            autoComplete="off"
            className="w-full rounded-lg border border-slate-700 bg-[#080d14] pl-3 pr-20 py-2 font-mono text-xs text-slate-100 placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
          />
          <div className="absolute right-2 flex items-center gap-1">
            {password && (
              <button
                type="button"
                onClick={async () => {
                  const ok = await copyToClipboard(password);
                  toast({ title: ok ? "Password copied" : "Copy failed", variant: ok ? "success" : "error" });
                }}
                aria-label="Copy password"
                className="p-1 text-slate-400 hover:text-emerald-300"
              >
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              onClick={() => setVisible((v) => !v)}
              aria-label={visible ? "Hide password" : "Show password"}
              className="p-1 text-slate-400 hover:text-slate-100"
            >
              {visible ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
            </button>
          </div>
        </div>

        <div className="rounded-lg border border-slate-800 bg-[#080d14] p-4 flex-1 space-y-3">
          {analysis ? (
            <>
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-sm font-semibold text-slate-100">{analysis.strength}</span>
                <span className="font-mono text-xs text-slate-400 tabular-nums">
                  {analysis.entropyBits} bits entropy
                </span>
              </div>

              <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                <div
                  className={`h-full transition-all duration-200 ${barColor}`}
                  style={{ width: `${analysis.score}%` }}
                />
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs border-y border-slate-800/80 py-2.5">
                <div>
                  <span className="text-slate-500 block">Online (throttled)</span>
                  <span className="text-slate-200 font-mono">{analysis.crackTimeOnline}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Offline (100 GH/s GPU)</span>
                  <span className="text-slate-200 font-mono">{analysis.crackTimeOffline}</span>
                </div>
              </div>

              <ul className="grid grid-cols-2 gap-1.5 text-xs">
                {[
                  { ok: analysis.checks.length, label: "12+ characters" },
                  { ok: analysis.checks.uppercase, label: "Uppercase" },
                  { ok: analysis.checks.lowercase, label: "Lowercase" },
                  { ok: analysis.checks.numbers, label: "Digits" },
                  { ok: analysis.checks.special, label: "Symbols" },
                  { ok: analysis.checks.notCommon, label: "Not common" },
                ].map((item) => (
                  <li
                    key={item.label}
                    className={`flex items-center gap-1.5 ${item.ok ? "text-emerald-400" : "text-slate-500"}`}
                  >
                    {item.ok ? (
                      <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    ) : (
                      <X className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    )}
                    <span>{item.label}</span>
                  </li>
                ))}
              </ul>

              {analysis.warnings.length > 0 && (
                <ul className="space-y-1 text-xs text-amber-300 pt-1">
                  {analysis.warnings.map((w) => (
                    <li key={w}>{w}</li>
                  ))}
                </ul>
              )}
            </>
          ) : (
            <p className="font-mono text-xs text-slate-500">
              Type a password or click Generate to measure entropy and brute-force resistance locally.
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
