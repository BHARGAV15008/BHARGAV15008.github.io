import { useState, type ChangeEvent } from "react";
import { FileSearch, Upload, Download } from "lucide-react";
import { csvEscape, parseForensicsLogs, type ForensicsSummary } from "@/src/lib/security";
import { generateHashClient } from "@/src/lib/utils";

const WEB_SSH_SAMPLE = `2026-12-12T08:14:22Z 203.0.113.45 GET /products?id=1%27%20UNION%20SELECT%201,2-- HTTP/1.1 200
2026-12-12T08:14:28Z 203.0.113.45 GET /../../etc/passwd HTTP/1.1 403
2026-12-12T08:15:02Z 198.51.100.22 sshd[1402]: Failed password for invalid user admin from 198.51.100.22 port 52411 ssh2
2026-12-12T08:15:09Z 198.51.100.22 sshd[1408]: Failed password for root from 198.51.100.22 port 52419 ssh2
2026-12-12T08:16:41Z 10.0.1.14 sudo: deploy : COMMAND=/usr/bin/systemctl restart nginx
2026-12-12T08:17:10Z 203.0.113.45 GET /search?q=<script>alert(1)</script> HTTP/1.1 400`;

const EMAIL_SAMPLE = `From: billing@trusted-vendor.example
Reply-To: urgent-payout@lookalike-domain.xyz
Subject: Immediate Wire Update
Authentication-Results: spf=fail dkim=none dmarc=fail
Received: from mail.lookalike-domain.xyz (198.51.100.88) by mx.corp.example
Please confirm at https://lookalike-domain.xyz/verify-invoice`;

const MAX_LOG_BYTES = 25 * 1024 * 1024;

export function ForensicsToolkit() {
  const [rawLogs, setRawLogs] = useState("");
  const [summary, setSummary] = useState<ForensicsSummary | null>(null);
  const [custodyHash, setCustodyHash] = useState("");
  const [error, setError] = useState("");

  const analyze = async (text: string) => {
    if (!text.trim()) return;
    setError("");
    try {
      setSummary(parseForensicsLogs(text));
      setCustodyHash(await generateHashClient(text, "sha256"));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to parse forensics artifacts.");
    }
  };

  const handleFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (file.size > MAX_LOG_BYTES) {
      setError("Log file exceeds 25 MB browser parsing limit.");
      return;
    }
    try {
      const text = await file.text();
      setRawLogs(text);
      await analyze(text);
    } catch {
      setError("Unable to read selected log file.");
    }
  };

  const exportCsv = () => {
    if (!summary) return;
    const header = "timestamp,artifact,source,severity,value\n";
    const rows = summary.parsedEvents
      .map((ev) =>
        [ev.timestamp, ev.artifact, ev.source, ev.severity, ev.value].map(csvEscape).join(","),
      )
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "forensics-timeline.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <article className="surface-panel rounded-2xl p-6 lg:col-span-2 flex flex-col">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 shrink-0">
            <FileSearch className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-100">Digital Forensics & Log Analyzer</h3>
            <p className="text-xs text-slate-400">Parse web, SSH, or email headers with SHA-256 chain-of-custody</p>
          </div>
        </div>
        <div className="flex items-center gap-3 text-xs">
          <button
            type="button"
            onClick={() => {
              setRawLogs(WEB_SSH_SAMPLE);
              void analyze(WEB_SSH_SAMPLE);
            }}
            className="font-medium text-emerald-400 hover:text-emerald-300"
          >
            Web/SSH sample
          </button>
          <button
            type="button"
            onClick={() => {
              setRawLogs(EMAIL_SAMPLE);
              void analyze(EMAIL_SAMPLE);
            }}
            className="font-medium text-slate-300 hover:text-white"
          >
            Email header sample
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-12 gap-4 items-stretch">
        <div className="md:col-span-5 flex flex-col gap-3">
          <textarea
            rows={8}
            value={rawLogs}
            onChange={(e) => setRawLogs(e.target.value)}
            placeholder="Paste Apache/Nginx logs, SSH auth.log, or raw email headers..."
            aria-label="Raw logs or email headers"
            className="w-full flex-1 min-h-[190px] rounded-lg border border-slate-700 bg-[#080d14] px-3 py-2.5 font-mono text-xs text-slate-100 placeholder-slate-500 focus:border-emerald-500 focus:outline-none resize-y"
          />
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => void analyze(rawLogs)}
              disabled={!rawLogs.trim()}
              className="flex-1 rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-[#05120c] hover:bg-emerald-400 disabled:opacity-40 transition-colors"
            >
              Parse Artifacts
            </button>
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-700 bg-[#121a27] px-3 py-2 text-xs font-medium text-slate-300 hover:border-emerald-500/40 whitespace-nowrap">
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              Log file
              <input type="file" accept=".log,.txt,.eml,.csv" onChange={handleFile} className="sr-only" aria-label="Upload log file" />
            </label>
          </div>
        </div>

        <div className="md:col-span-7 rounded-lg border border-slate-800 bg-[#080d14] p-4 min-h-[240px] max-h-[400px] overflow-y-auto space-y-4">
          {error && <p className="font-mono text-xs text-rose-400">{error}</p>}
          {summary ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3 text-xs">
                <div className="text-slate-300 tabular-nums">
                  {summary.totalLines} lines · {summary.uniqueIPs.length} IPs · {summary.parsedEvents.length} events
                </div>
                <button
                  type="button"
                  onClick={exportCsv}
                  className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" /> Export CSV
                </button>
              </div>

              {summary.emailAuth && (
                <div className="rounded-lg border border-slate-800 bg-[#0d131d] p-3 text-xs space-y-1">
                  <p className="font-semibold text-slate-200">Email Authentication Check</p>
                  <p className="text-slate-400 font-mono">
                    SPF: {summary.emailAuth.spf || "missing"} · DKIM: {summary.emailAuth.dkim || "missing"} · DMARC: {summary.emailAuth.dmarc || "missing"}
                  </p>
                  {summary.emailAuth.mismatchWarning && (
                    <p className="text-rose-400 font-medium">
                      Warning: From and Reply-To domains do not match (potential spoofing).
                    </p>
                  )}
                </div>
              )}

              {summary.attackDetections.length > 0 && (
                <div className="space-y-1.5 text-xs">
                  <p className="font-semibold text-slate-200">Detected Anomalies</p>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-amber-300">
                    {summary.attackDetections.map((a) => (
                      <span key={a.type} className="tabular-nums">
                        {a.type} ({a.count})
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-800 text-slate-500">
                    <tr>
                      <th className="py-1.5 pr-3 font-medium">Timestamp</th>
                      <th className="py-1.5 pr-3 font-medium">Artifact</th>
                      <th className="py-1.5 pr-3 font-medium">Source</th>
                      <th className="py-1.5 font-medium">Severity</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70 font-mono">
                    {summary.parsedEvents.slice(0, 12).map((ev) => (
                      <tr key={ev.id}>
                        <td className="py-2 pr-3 text-slate-400 whitespace-nowrap tabular-nums">{ev.timestamp}</td>
                        <td className="py-2 pr-3 text-slate-200">{ev.artifact}</td>
                        <td className="py-2 pr-3 text-slate-400 whitespace-nowrap">{ev.source}</td>
                        <td
                          className={`py-2 capitalize ${
                            ev.severity === "critical"
                              ? "text-rose-400"
                              : ev.severity === "high"
                              ? "text-amber-400"
                              : ev.severity === "medium"
                              ? "text-yellow-300"
                              : "text-slate-400"
                          }`}
                        >
                          {ev.severity}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {summary.parsedEvents.length > 12 && (
                  <p className="mt-2 text-[11px] text-slate-500">
                    Showing first 12 of {summary.parsedEvents.length} events — export CSV for the full timeline.
                  </p>
                )}
              </div>

              {custodyHash && (
                <p className="border-t border-slate-800 pt-2.5 font-mono text-[11px] text-slate-500 break-all">
                  Chain-of-Custody SHA-256: {custodyHash}
                </p>
              )}
            </>
          ) : (
            <div className="flex h-full min-h-[200px] items-center justify-center text-center text-xs text-slate-500 px-4">
              Paste raw evidence or load a sample preset to extract indicators, anomalies, and a timeline.
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
