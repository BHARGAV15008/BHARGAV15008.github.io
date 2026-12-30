import { useMemo, useState, type ComponentType } from "react";
import { Search } from "lucide-react";
import { MalwareAnalyzer } from "@/src/components/tools/MalwareAnalyzer";
import { ForensicsToolkit } from "@/src/components/tools/ForensicsToolkit";
import { ThreatIntelLookup } from "@/src/components/tools/ThreatIntelLookup";
import { NetworkScanner } from "@/src/components/tools/NetworkScanner";
import { PortScanner } from "@/src/components/tools/PortScanner";
import { PayloadGenerator } from "@/src/components/tools/PayloadGenerator";
import { JWTDecoder } from "@/src/components/tools/JWTDecoder";
import { HashGenerator } from "@/src/components/tools/HashGenerator";
import { PasswordChecker } from "@/src/components/tools/PasswordChecker";
import { Base64Encoder } from "@/src/components/tools/Base64Encoder";
import { SQLiGenerator } from "@/src/components/tools/SQLiGenerator";

type ToolCategory = "all" | "analysis" | "network" | "crypto" | "appsec";

interface ToolEntry {
  id: string;
  name: string;
  keywords: string;
  category: Exclude<ToolCategory, "all">;
  wide?: boolean;
  Component: ComponentType;
}

const CATEGORIES: { id: ToolCategory; label: string }[] = [
  { id: "all", label: "All Tools (11)" },
  { id: "analysis", label: "Analysis & IR" },
  { id: "network", label: "Network" },
  { id: "crypto", label: "Crypto & Encoding" },
  { id: "appsec", label: "AppSec & Labs" },
];

const TOOLS: ToolEntry[] = [
  {
    id: "malware",
    name: "Static Malware Triage Engine",
    keywords: "malware entropy yara magic bytes strings hash pe elf",
    category: "analysis",
    wide: true,
    Component: MalwareAnalyzer,
  },
  {
    id: "forensics",
    name: "Digital Forensics & Log Analyzer",
    keywords: "forensics logs apache nginx ssh email spf dkim dmarc csv timeline",
    category: "analysis",
    wide: true,
    Component: ForensicsToolkit,
  },
  {
    id: "threat-intel",
    name: "IOC & Threat Intel Analyzer",
    keywords: "ioc threat intel defang refang sigma yara snort cve domain ip",
    category: "analysis",
    Component: ThreatIntelLookup,
  },
  {
    id: "network",
    name: "Network Recon Workbench",
    keywords: "subnet cidr calculator dns nmap ipv4 lookup",
    category: "network",
    Component: NetworkScanner,
  },
  {
    id: "ports",
    name: "Port & Service Analyzer",
    keywords: "port scanner tcp localhost hardening services",
    category: "network",
    Component: PortScanner,
  },
  {
    id: "hash",
    name: "Hash & HMAC Studio",
    keywords: "hash md5 sha1 sha256 sha512 sha3 hmac verify identifier file",
    category: "crypto",
    Component: HashGenerator,
  },
  {
    id: "encoder",
    name: "Multi-Format Encoder",
    keywords: "base64 base64url hex url rot13 binary powershell utf16 encode decode",
    category: "crypto",
    Component: Base64Encoder,
  },
  {
    id: "password",
    name: "Password Auditor",
    keywords: "password strength entropy crack generator csprng",
    category: "crypto",
    Component: PasswordChecker,
  },
  {
    id: "jwt",
    name: "JWT Auditor",
    keywords: "jwt token decode claims alg none expiry",
    category: "appsec",
    Component: JWTDecoder,
  },
  {
    id: "sqli",
    name: "SQLi Reference & Fix Lab",
    keywords: "sql injection sqli mysql postgres mssql oracle sqlite parameterized",
    category: "appsec",
    Component: SQLiGenerator,
  },
  {
    id: "payload",
    name: "Purple-Team Payload & Detection Workbench",
    keywords: "payload reverse shell sigma rule detection bash python powershell",
    category: "appsec",
    wide: true,
    Component: PayloadGenerator,
  },
];

export default function Tools() {
  const [category, setCategory] = useState<ToolCategory>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOOLS.filter((tool) => {
      if (category !== "all" && tool.category !== category) return false;
      if (!q) return true;
      return `${tool.name} ${tool.keywords}`.toLowerCase().includes(q);
    });
  }, [category, query]);

  return (
    <section className="mx-auto max-w-6xl px-6 py-14">
      <div className="mb-10 max-w-2xl">
        <p className="text-sm font-medium text-emerald-400">Interactive Security Workbench</p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-100">
          Security Analysis Tools
        </h1>
        <p className="mt-3 text-base text-slate-400 leading-relaxed">
          Eleven practical utilities upgraded for deterministic local analysis and safe server-side inspection—no mocked detections or random outputs.
        </p>
      </div>

      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="group"
          aria-label="Tool categories"
          className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-800 bg-[#0d131d] p-1"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              aria-pressed={category === cat.id}
              onClick={() => setCategory(cat.id)}
              className={`rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                category === cat.id
                  ? "bg-emerald-500 text-[#05120c] font-semibold"
                  : "text-slate-400 hover:text-slate-100"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter tools..."
            aria-label="Filter security tools"
            className="w-full rounded-xl border border-slate-800 bg-[#0d131d] pl-9 pr-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
          />
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="grid gap-6 lg:grid-cols-2">
          {filtered.map(({ id, wide, Component }) => (
            <div key={id} className={wide ? "lg:col-span-2" : ""}>
              <Component />
            </div>
          ))}
        </div>
      ) : (
        <div className="surface-panel rounded-2xl p-12 text-center">
          <p className="text-sm text-slate-300 font-medium">No tools match your search.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("all");
            }}
            className="mt-4 text-sm font-medium text-emerald-400 hover:text-emerald-300"
          >
            Reset filters
          </button>
        </div>
      )}
    </section>
  );
}
