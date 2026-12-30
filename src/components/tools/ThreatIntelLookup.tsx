import { useState } from "react";
import { Search, Copy, Globe } from "lucide-react";
import { analyzeIOC, type IOCAnalysis } from "@/src/lib/security";
import { copyToClipboard } from "@/src/lib/utils";
import { useToast } from "@/src/components/ui/ToastProvider";

interface DnsResult {
  domain: string;
  records: Record<string, string[]>;
  totalRecords: number;
  note: string;
}

export function ThreatIntelLookup() {
  const { toast } = useToast();
  const [input, setInput] = useState("");
  const [analysis, setAnalysis] = useState<IOCAnalysis | null>(null);
  const [dnsData, setDnsData] = useState<DnsResult | null>(null);
  const [dnsError, setDnsError] = useState("");
  const [loadingDns, setLoadingDns] = useState(false);

  const runAnalyze = async (raw = input) => {
    if (!raw.trim()) return;
    const res = analyzeIOC(raw);
    setAnalysis(res);
    setDnsData(null);
    setDnsError("");

    if (res.type === "domain") {
      setLoadingDns(true);
      try {
        const resp = await fetch("/api/tools/dns-lookup", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ domain: res.normalized }),
        });
        const text = await resp.text();
        let payload: (DnsResult & { error?: string }) | null = null;
        try {
          payload = text ? JSON.parse(text) : null;
        } catch {
          payload = null;
        }
        if (resp.ok && payload && payload.records) {
          setDnsData(payload);
        } else {
          setDnsError(payload?.error || "Live DNS lookup unavailable for this indicator.");
        }
      } catch {
        setDnsError("Live DNS lookup failed (network unavailable).");
      } finally {
        setLoadingDns(false);
      }
    }
  };

  return (
    <article className="surface-panel rounded-2xl p-6 flex flex-col">
      <div className="flex items-start justify-between gap-2 mb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 shrink-0">
            <Search className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-100">IOC & Threat Intel Analyzer</h3>
            <p className="text-xs text-slate-400">Classify, defang, map ATT&CK & generate rules</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            const sample = "http://198.51.100.42/verify-account";
            setInput(sample);
            void runAnalyze(sample);
          }}
          className="text-xs font-medium text-emerald-400 hover:text-emerald-300 whitespace-nowrap"
        >
          Sample
        </button>
      </div>

      <div className="space-y-3 flex-1 flex flex-col">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && void runAnalyze()}
            placeholder="IP, domain, URL, email, hash, or CVE..."
            aria-label="Indicator of Compromise"
            className="flex-1 min-w-0 rounded-lg border border-slate-700 bg-[#080d14] px-3 py-2 font-mono text-xs text-slate-100 placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => void runAnalyze()}
            className="rounded-lg bg-emerald-500 px-4 py-2 text-xs font-semibold text-[#05120c] hover:bg-emerald-400 transition-colors whitespace-nowrap"
          >
            Analyze
          </button>
        </div>

        <div className="rounded-lg border border-slate-800 bg-[#080d14] p-3 flex-1 space-y-3 min-h-[160px] max-h-[300px] overflow-y-auto">
          {analysis ? (
            <>
              <div className="flex items-baseline justify-between gap-2 border-b border-slate-800 pb-2 text-xs">
                <span className="font-semibold text-slate-100 uppercase">{analysis.type} · {analysis.scope}</span>
                <span
                  className={`font-mono font-medium capitalize ${
                    analysis.riskLevel === "high"
                      ? "text-rose-400"
                      : analysis.riskLevel === "medium"
                      ? "text-amber-400"
                      : "text-emerald-400"
                  }`}
                >
                  {analysis.riskLevel} ({analysis.riskScore})
                </span>
              </div>

              <div className="text-xs">
                <div className="flex items-center justify-between text-slate-500 mb-0.5">
                  <span>Defanged indicator</span>
                  <button
                    type="button"
                    onClick={async () => {
                      const ok = await copyToClipboard(analysis.defanged);
                      toast({ title: ok ? "Defanged IOC copied" : "Copy failed", variant: ok ? "success" : "error" });
                    }}
                    className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300"
                  >
                    <Copy className="h-3 w-3" aria-hidden="true" /> Copy
                  </button>
                </div>
                <code className="font-mono text-slate-200 break-all">{analysis.defanged}</code>
              </div>

              <ul className="space-y-1 text-xs text-slate-400 list-disc list-inside">
                {analysis.findings.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>

              {loadingDns && (
                <p className="text-xs text-slate-400 flex items-center gap-1.5">
                  <Globe className="h-3.5 w-3.5" aria-hidden="true" /> Resolving live DNS records...
                </p>
              )}
              {dnsError && (
                <p className="text-xs text-amber-300 border-t border-slate-800 pt-2">{dnsError}</p>
              )}
              {dnsData && (
                <div className="text-xs border-t border-slate-800 pt-2 space-y-1.5">
                  <p className="font-medium text-slate-200">DNS Lookup ({dnsData.totalRecords} records)</p>
                  <p className="text-slate-400">{dnsData.note}</p>
                  {Object.entries(dnsData.records).map(([type, vals]) =>
                    vals.length > 0 ? (
                      <div key={type}>
                        <span className="font-semibold text-emerald-400">{type}:</span>{" "}
                        <span className="font-mono text-slate-300 break-all">{vals.join(", ")}</span>
                      </div>
                    ) : null,
                  )}
                </div>
              )}

              <div className="border-t border-slate-800 pt-2">
                <p className="text-xs font-medium text-slate-300 mb-1">{analysis.detectionRule.format} Template</p>
                <pre className="font-mono text-[11px] text-slate-300 whitespace-pre-wrap break-all">
                  {analysis.detectionRule.rule}
                </pre>
              </div>
            </>
          ) : (
            <p className="font-mono text-xs text-slate-500">
              Enter an indicator to classify deterministically, defang safely, and generate a starter detection rule.
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
