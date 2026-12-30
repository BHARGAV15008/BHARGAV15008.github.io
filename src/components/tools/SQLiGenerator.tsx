import { useMemo, useState } from "react";
import { Database, Copy } from "lucide-react";
import {
  getSQLiReference,
  transformEncoding,
  type SQLiAttackType,
  type SQLiDbType,
} from "@/src/lib/security";
import { copyToClipboard } from "@/src/lib/utils";
import { useToast } from "@/src/components/ui/ToastProvider";

const DBS: { value: SQLiDbType; label: string }[] = [
  { value: "mysql", label: "MySQL" },
  { value: "postgresql", label: "PostgreSQL" },
  { value: "mssql", label: "SQL Server" },
  { value: "oracle", label: "Oracle" },
  { value: "sqlite", label: "SQLite" },
];

const TYPES: { value: SQLiAttackType; label: string }[] = [
  { value: "union-based", label: "UNION-based" },
  { value: "boolean-based", label: "Boolean-blind" },
  { value: "time-based", label: "Time-blind" },
  { value: "error-based", label: "Error-based" },
  { value: "auth-bypass", label: "Auth Bypass" },
  { value: "schema-enum", label: "Schema Enum" },
];

export function SQLiGenerator() {
  const { toast } = useToast();
  const [dbType, setDbType] = useState<SQLiDbType>("postgresql");
  const [attackType, setAttackType] = useState<SQLiAttackType>("union-based");
  const [encoding, setEncoding] = useState<"raw" | "url" | "base64">("raw");
  const [remLang, setRemLang] = useState<"node" | "python" | "go" | "java">("node");

  const ref = useMemo(() => getSQLiReference(dbType, attackType), [dbType, attackType]);
  const displayPayload =
    encoding === "raw" ? ref.payload : transformEncoding(ref.payload, encoding, "encode");

  return (
    <article className="surface-panel rounded-2xl p-6 flex flex-col">
      <div className="flex items-center gap-3 mb-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 shrink-0">
          <Database className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-slate-100">SQLi Reference & Fix Lab</h3>
          <p className="text-xs text-slate-400">Authorized test strings + parameterized remediation</p>
        </div>
      </div>

      <div className="space-y-3 flex-1 flex flex-col">
        <div className="grid grid-cols-3 gap-2">
          <select
            aria-label="Database engine"
            value={dbType}
            onChange={(e) => setDbType(e.target.value as SQLiDbType)}
            className="rounded-lg border border-slate-700 bg-[#080d14] px-2.5 py-2 text-xs text-slate-200 focus:border-emerald-500 focus:outline-none"
          >
            {DBS.map((d) => (
              <option key={d.value} value={d.value}>{d.label}</option>
            ))}
          </select>
          <select
            aria-label="SQL injection category"
            value={attackType}
            onChange={(e) => setAttackType(e.target.value as SQLiAttackType)}
            className="rounded-lg border border-slate-700 bg-[#080d14] px-2.5 py-2 text-xs text-slate-200 focus:border-emerald-500 focus:outline-none"
          >
            {TYPES.map((t) => (
              <option key={t.value} value={t.value}>{t.label}</option>
            ))}
          </select>
          <select
            aria-label="Payload encoding"
            value={encoding}
            onChange={(e) => setEncoding(e.target.value as typeof encoding)}
            className="rounded-lg border border-slate-700 bg-[#080d14] px-2.5 py-2 text-xs text-slate-200 focus:border-emerald-500 focus:outline-none"
          >
            <option value="raw">Raw</option>
            <option value="url">URL</option>
            <option value="base64">Base64</option>
          </select>
        </div>

        <div className="rounded-lg border border-slate-800 bg-[#080d14] p-3">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs text-slate-500">Test string (authorized labs only)</span>
            <button
              type="button"
              onClick={async () => {
                const ok = await copyToClipboard(displayPayload);
                toast({ title: ok ? "Copied reference" : "Copy failed", variant: ok ? "success" : "error" });
              }}
              className="inline-flex items-center gap-1 text-xs text-emerald-400 hover:text-emerald-300"
            >
              <Copy className="h-3 w-3" aria-hidden="true" /> Copy
            </button>
          </div>
          <code className="block font-mono text-xs text-amber-300 break-all">{displayPayload}</code>
          <p className="mt-2 text-xs text-slate-400 leading-relaxed">{ref.explanation}</p>
        </div>

        <div className="rounded-lg border border-slate-800 bg-[#080d14] p-3 flex-1">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-xs font-medium text-emerald-400">Parameterized fix</span>
            <div className="flex items-center gap-1">
              {(["node", "python", "go", "java"] as const).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setRemLang(lang)}
                  className={`rounded px-2 py-0.5 text-xs capitalize transition-colors ${
                    remLang === lang
                      ? "bg-emerald-500/20 text-emerald-300"
                      : "text-slate-500 hover:text-slate-300"
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>
          <pre className="font-mono text-xs text-slate-300 overflow-x-auto whitespace-pre-wrap">
            {ref.remediation[remLang]}
          </pre>
        </div>
      </div>
    </article>
  );
}
