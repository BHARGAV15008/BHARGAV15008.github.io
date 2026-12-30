import { useState } from "react";
import { Radio } from "lucide-react";
import { lookupPortsInRange, type PortInfo } from "@/src/lib/security";

interface LocalProbeResult {
  port: number;
  state: "open" | "closed";
}

export function PortScanner() {
  const [startPort, setStartPort] = useState("20");
  const [endPort, setEndPort] = useState("445");
  const [services, setServices] = useState<PortInfo[]>(() => lookupPortsInRange(20, 445));
  const [localResults, setLocalResults] = useState<LocalProbeResult[] | null>(null);
  const [probing, setProbing] = useState(false);
  const [error, setError] = useState("");

  const handleLookup = () => {
    const start = Number(startPort);
    const end = Number(endPort);
    if (!Number.isInteger(start) || !Number.isInteger(end) || start < 1 || end > 65535 || start > end) {
      setError("Enter valid ports between 1 and 65535 (start ≤ end).");
      return;
    }
    setError("");
    setServices(lookupPortsInRange(start, end));
  };

  const handleLocalhostProbe = async () => {
    setProbing(true);
    setError("");
    try {
      const res = await fetch("/api/tools/port-check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          host: "127.0.0.1",
          ports: [22, 80, 443, 3000, 5432, 6379, 8080],
        }),
      });
      const text = await res.text();
      let data: { results?: LocalProbeResult[]; error?: string } = {};
      try {
        data = text ? JSON.parse(text) : {};
      } catch {
        data = {};
      }
      if (!res.ok || !Array.isArray(data.results)) throw new Error(data.error || "Probe failed");
      setLocalResults(data.results);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not check local ports.");
    } finally {
      setProbing(false);
    }
  };

  return (
    <article className="surface-panel rounded-2xl p-6 flex flex-col">
      <div className="flex items-start justify-between gap-2 mb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 shrink-0">
            <Radio className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-100">Port & Service Analyzer</h3>
            <p className="text-xs text-slate-400">Hardening guide + safe localhost TCP probe</p>
          </div>
        </div>
      </div>

      <div className="space-y-3 flex-1 flex flex-col">
        <div className="grid grid-cols-3 gap-2">
          <input
            type="number"
            min={1}
            max={65535}
            value={startPort}
            onChange={(e) => setStartPort(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleLookup()}
            aria-label="Start port"
            placeholder="Start"
            className="rounded-lg border border-slate-700 bg-[#080d14] px-3 py-2 font-mono text-xs text-slate-100 focus:border-emerald-500 focus:outline-none"
          />
          <input
            type="number"
            min={1}
            max={65535}
            value={endPort}
            onChange={(e) => setEndPort(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleLookup()}
            aria-label="End port"
            placeholder="End"
            className="rounded-lg border border-slate-700 bg-[#080d14] px-3 py-2 font-mono text-xs text-slate-100 focus:border-emerald-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={handleLookup}
            className="rounded-lg bg-emerald-500 px-3 py-2 text-xs font-semibold text-[#05120c] hover:bg-emerald-400 transition-colors"
          >
            Inspect
          </button>
        </div>

        <button
          type="button"
          onClick={handleLocalhostProbe}
          disabled={probing}
          className="w-full rounded-lg border border-slate-700 bg-[#121a27] px-3 py-2 text-xs font-medium text-slate-200 hover:border-emerald-500/40 disabled:opacity-50 transition-colors"
        >
          {probing ? "Checking 127.0.0.1..." : "Probe Local Loopback (127.0.0.1)"}
        </button>

        {error && <p className="font-mono text-xs text-rose-400">{error}</p>}

        {localResults && (
          <div className="rounded-lg border border-slate-800 bg-[#080d14] p-2.5 text-xs">
            <p className="text-slate-400 mb-1.5 font-medium">Live 127.0.0.1 check</p>
            <div className="flex flex-wrap gap-x-3 gap-y-1 font-mono tabular-nums">
              {localResults.map((r) => (
                <span key={r.port} className={r.state === "open" ? "text-emerald-400" : "text-slate-500"}>
                  :{r.port} {r.state}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="rounded-lg border border-slate-800 bg-[#080d14] p-3 flex-1 min-h-[140px] max-h-[240px] overflow-y-auto space-y-2.5">
          {services.length > 0 ? (
            services.map((s) => (
              <div key={s.port} className="border-b border-slate-800/70 pb-2 last:border-0 text-xs">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono font-medium text-slate-100 tabular-nums">
                    {s.port}/{s.protocol} · {s.service}
                  </span>
                  <span
                    className={`capitalize font-medium ${
                      s.risk === "critical"
                        ? "text-rose-400"
                        : s.risk === "high"
                        ? "text-amber-400"
                        : s.risk === "medium"
                        ? "text-yellow-300"
                        : "text-emerald-400"
                    }`}
                  >
                    {s.risk} risk
                  </span>
                </div>
                <p className="text-slate-400 mt-0.5">{s.hardening}</p>
              </div>
            ))
          ) : (
            <p className="font-mono text-xs text-slate-500">No cataloged high-interest services in this port range.</p>
          )}
        </div>
      </div>
    </article>
  );
}
