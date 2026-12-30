import { useMemo, useState } from "react";
import { Network, Copy, Globe } from "lucide-react";
import { buildNmapCommand, calculateSubnet } from "@/src/lib/security";
import { copyToClipboard } from "@/src/lib/utils";
import { useToast } from "@/src/components/ui/ToastProvider";

export function NetworkScanner() {
  const { toast } = useToast();
  const [tab, setTab] = useState<"subnet" | "dns" | "nmap">("subnet");

  // Subnet state
  const [cidr, setCidr] = useState("192.168.1.0/24");
  const subnetResult = useMemo(() => {
    try {
      return { data: calculateSubnet(cidr), error: "" };
    } catch (err) {
      return { data: null, error: err instanceof Error ? err.message : "Invalid CIDR" };
    }
  }, [cidr]);

  // DNS state
  const [domain, setDomain] = useState("");
  const [dnsLoading, setDnsLoading] = useState(false);
  const [dnsError, setDnsError] = useState("");
  const [dnsOutput, setDnsOutput] = useState<{
    domain: string;
    records: Record<string, string[]>;
    totalRecords: number;
    note: string;
  } | null>(null);

  // Nmap Builder state
  const [target, setTarget] = useState("192.168.1.0/24");
  const [ports, setPorts] = useState("22,80,443,8080");
  const [scanType, setScanType] = useState<"syn" | "connect" | "version" | "vuln">("version");
  const [timing, setTiming] = useState<"T2" | "T3" | "T4">("T3");
  const [noPing, setNoPing] = useState(false);

  const nmapCmd = buildNmapCommand({ target, ports, scanType, timing, noPing });

  const runDns = async () => {
    if (!domain.trim()) {
      setDnsError("Enter a domain name (e.g. example.com).");
      return;
    }
    setDnsLoading(true);
    setDnsError("");
    setDnsOutput(null);
    try {
      const res = await fetch("/api/tools/dns-lookup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ domain: domain.trim() }),
      });
      const text = await res.text();
      let data: {
        domain?: string;
        records?: Record<string, string[]>;
        totalRecords?: number;
        note?: string;
        error?: string;
      } = {};
      try {
        data = text ? JSON.parse(text) : {};
      } catch {
        data = {};
      }
      if (!res.ok || !data.records || !data.domain) {
        throw new Error(data.error || "DNS lookup failed");
      }
      setDnsOutput({
        domain: data.domain,
        records: data.records,
        totalRecords: data.totalRecords ?? 0,
        note: data.note || "",
      });
    } catch (err) {
      setDnsError(err instanceof Error ? err.message : "Lookup error");
    } finally {
      setDnsLoading(false);
    }
  };

  return (
    <article className="surface-panel rounded-2xl p-6 flex flex-col">
      <div className="flex flex-wrap items-start justify-between gap-2 mb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 shrink-0">
            <Network className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-100">Network Recon Workbench</h3>
            <p className="text-xs text-slate-400">CIDR calculator, live DNS lookup & Nmap builder</p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-1 rounded-lg bg-[#080d14] p-1 border border-slate-800 mb-3">
        {(
          [
            { id: "subnet", label: "Subnet" },
            { id: "dns", label: "DNS" },
            { id: "nmap", label: "Nmap" },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`flex-1 rounded-md py-1.5 text-xs font-medium transition-colors ${
              tab === t.id ? "bg-[#162132] text-slate-100" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "subnet" && (
        <div className="space-y-3 flex-1">
          <input
            type="text"
            value={cidr}
            onChange={(e) => setCidr(e.target.value)}
            placeholder="192.168.1.0/24"
            aria-label="IPv4 CIDR block"
            className="w-full rounded-lg border border-slate-700 bg-[#080d14] px-3 py-2 font-mono text-xs text-slate-100 focus:border-emerald-500 focus:outline-none"
          />
          <div className="rounded-lg border border-slate-800 bg-[#080d14] p-3 text-xs space-y-2">
            {subnetResult.error ? (
              <p className="text-rose-400 font-mono">{subnetResult.error}</p>
            ) : subnetResult.data ? (
              <div className="grid grid-cols-2 gap-y-2 gap-x-3 font-mono">
                <div>
                  <span className="text-slate-500 block font-sans">Network</span>
                  <span className="text-emerald-300">{subnetResult.data.networkAddress}</span>
                </div>
                <div>
                  <span className="text-slate-500 block font-sans">Broadcast</span>
                  <span className="text-slate-200">{subnetResult.data.broadcastAddress}</span>
                </div>
                <div>
                  <span className="text-slate-500 block font-sans">Netmask</span>
                  <span className="text-slate-200">{subnetResult.data.subnetMask}</span>
                </div>
                <div>
                  <span className="text-slate-500 block font-sans">Usable Hosts</span>
                  <span className="text-slate-200 tabular-nums">{subnetResult.data.usableHosts.toLocaleString()}</span>
                </div>
                <div className="col-span-2 border-t border-slate-800/80 pt-2">
                  <span className="text-slate-500 block font-sans">Usable Range</span>
                  <span className="text-slate-200">
                    {subnetResult.data.firstHost} – {subnetResult.data.lastHost}
                  </span>
                </div>
                <div className="col-span-2 text-[11px] text-slate-500">
                  Class {subnetResult.data.ipClass} · {subnetResult.data.scope}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      )}

      {tab === "dns" && (
        <div className="space-y-3 flex-1">
          <div className="flex gap-2">
            <input
              type="text"
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && void runDns()}
              placeholder="example.com"
              aria-label="Domain name for DNS lookup"
              className="flex-1 rounded-lg border border-slate-700 bg-[#080d14] px-3 py-2 font-mono text-xs text-slate-100 focus:border-emerald-500 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => void runDns()}
              disabled={dnsLoading}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-2 text-xs font-semibold text-[#05120c] hover:bg-emerald-400 disabled:opacity-50"
            >
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              {dnsLoading ? "..." : "Query"}
            </button>
          </div>
          <div className="rounded-lg border border-slate-800 bg-[#080d14] p-3 text-xs min-h-[150px] max-h-[220px] overflow-y-auto space-y-2">
            {dnsError && <p className="text-rose-400 font-mono">{dnsError}</p>}
            {dnsOutput ? (
              <>
                <p className="text-slate-400">{dnsOutput.note}</p>
                {Object.entries(dnsOutput.records).map(([type, vals]) =>
                  vals.length > 0 ? (
                    <div key={type}>
                      <span className="font-semibold text-emerald-400">{type}:</span>
                      <pre className="font-mono text-slate-300 whitespace-pre-wrap break-all mt-0.5">
                        {vals.join("\n")}
                      </pre>
                    </div>
                  ) : null,
                )}
              </>
            ) : (
              !dnsError && <p className="text-slate-500 font-mono">Queries A, AAAA, MX, NS, TXT, and CNAME via server DNS.</p>
            )}
          </div>
        </div>
      )}

      {tab === "nmap" && (
        <div className="space-y-3 flex-1">
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              placeholder="Target host/CIDR"
              aria-label="Nmap target"
              className="rounded-lg border border-slate-700 bg-[#080d14] px-2.5 py-2 font-mono text-xs text-slate-100 focus:border-emerald-500 focus:outline-none"
            />
            <input
              type="text"
              value={ports}
              onChange={(e) => setPorts(e.target.value)}
              placeholder="Ports (22,80,443)"
              aria-label="Nmap ports"
              className="rounded-lg border border-slate-700 bg-[#080d14] px-2.5 py-2 font-mono text-xs text-slate-100 focus:border-emerald-500 focus:outline-none"
            />
            <select
              aria-label="Nmap scan type"
              value={scanType}
              onChange={(e) => setScanType(e.target.value as typeof scanType)}
              className="rounded-lg border border-slate-700 bg-[#080d14] px-2.5 py-2 text-xs text-slate-200 focus:border-emerald-500 focus:outline-none"
            >
              <option value="version">Version + Scripts (-sV -sC)</option>
              <option value="syn">SYN Stealth (-sS)</option>
              <option value="connect">TCP Connect (-sT)</option>
              <option value="vuln">Vuln Scripts (--script vuln)</option>
            </select>
            <select
              aria-label="Nmap timing template"
              value={timing}
              onChange={(e) => setTiming(e.target.value as typeof timing)}
              className="rounded-lg border border-slate-700 bg-[#080d14] px-2.5 py-2 text-xs text-slate-200 focus:border-emerald-500 focus:outline-none"
            >
              <option value="T2">T2 Polite</option>
              <option value="T3">T3 Normal</option>
              <option value="T4">T4 Aggressive</option>
            </select>
          </div>
          <label className="flex items-center gap-2 text-xs text-slate-400">
            <input
              type="checkbox"
              checked={noPing}
              onChange={(e) => setNoPing(e.target.checked)}
              className="accent-emerald-500"
            />
            Skip host discovery (-Pn)
          </label>
          <div className="rounded-lg border border-slate-800 bg-[#080d14] p-3">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-slate-500">Generated command</span>
              <button
                type="button"
                onClick={async () => {
                  const ok = await copyToClipboard(nmapCmd);
                  toast({ title: ok ? "Nmap command copied" : "Copy failed", variant: ok ? "success" : "error" });
                }}
                className="inline-flex items-center gap-1 text-xs text-emerald-400 hover:text-emerald-300"
              >
                <Copy className="h-3 w-3" aria-hidden="true" /> Copy
              </button>
            </div>
            <code className="block font-mono text-xs text-emerald-300 break-all">{nmapCmd}</code>
          </div>
        </div>
      )}
    </article>
  );
}
