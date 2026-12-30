import { useMemo, useState } from "react";
import { TerminalSquare, Copy, Download } from "lucide-react";
import { generateAuthorizedPayload } from "@/src/lib/security";
import { copyToClipboard } from "@/src/lib/utils";
import { useToast } from "@/src/components/ui/ToastProvider";

const TEMPLATES = [
  { value: "bash-tcp", label: "Bash /dev/tcp" },
  { value: "python-pty", label: "Python3 PTY Socket" },
  { value: "powershell-tcp", label: "PowerShell TCPClient" },
  { value: "node-tcp", label: "Node.js net + child_process" },
  { value: "php-sock", label: "PHP fsockopen" },
  { value: "nc-mkfifo", label: "Netcat mkfifo" },
] as const;

export function PayloadGenerator() {
  const { toast } = useToast();
  const [template, setTemplate] = useState<(typeof TEMPLATES)[number]["value"]>("bash-tcp");
  const [host, setHost] = useState("10.10.14.2");
  const [port, setPort] = useState("4444");
  const [encoding, setEncoding] = useState<"none" | "base64" | "url" | "double-url" | "hex" | "ps-utf16le">("none");
  const [view, setView] = useState<"payload" | "detection">("payload");

  const output = useMemo(
    () => generateAuthorizedPayload({ template, host, port, encoding }),
    [template, host, port, encoding],
  );

  const downloadFile = () => {
    const body = `# Authorized Lab Artifact — ${template}\n# Listener: ${output.listener}\n\n${output.encoded}\n\n# Matching Sigma Detection\n${output.detectionRule}\n`;
    const blob = new Blob([body], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `lab-${template}.txt`;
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
            <TerminalSquare className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-100">Purple-Team Payload & Detection Workbench</h3>
            <p className="text-xs text-slate-400">Authorized CTF/lab templates paired with matching Sigma detection rules</p>
          </div>
        </div>
        <div className="flex items-center gap-1 rounded-lg bg-[#080d14] p-1 border border-slate-800">
          <button
            type="button"
            onClick={() => setView("payload")}
            className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
              view === "payload" ? "bg-[#162132] text-slate-100" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Payload
          </button>
          <button
            type="button"
            onClick={() => setView("detection")}
            className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
              view === "detection" ? "bg-[#162132] text-slate-100" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Sigma Rule
          </button>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2.5 mb-3">
        <select
          aria-label="Payload template"
          value={template}
          onChange={(e) => setTemplate(e.target.value as typeof template)}
          className="rounded-lg border border-slate-700 bg-[#080d14] px-3 py-2 text-xs text-slate-200 focus:border-emerald-500 focus:outline-none"
        >
          {TEMPLATES.map((t) => (
            <option key={t.value} value={t.value}>{t.label}</option>
          ))}
        </select>
        <input
          type="text"
          value={host}
          onChange={(e) => setHost(e.target.value)}
          placeholder="LHOST (e.g. 10.10.14.2)"
          aria-label="Listener host"
          className="rounded-lg border border-slate-700 bg-[#080d14] px-3 py-2 font-mono text-xs text-slate-100 focus:border-emerald-500 focus:outline-none"
        />
        <input
          type="text"
          value={port}
          onChange={(e) => setPort(e.target.value)}
          placeholder="LPORT"
          aria-label="Listener port"
          className="rounded-lg border border-slate-700 bg-[#080d14] px-3 py-2 font-mono text-xs text-slate-100 focus:border-emerald-500 focus:outline-none"
        />
        <select
          aria-label="Output encoding"
          value={encoding}
          onChange={(e) => setEncoding(e.target.value as typeof encoding)}
          className="rounded-lg border border-slate-700 bg-[#080d14] px-3 py-2 text-xs text-slate-200 focus:border-emerald-500 focus:outline-none"
        >
          <option value="none">No encoding</option>
          <option value="base64">Base64</option>
          <option value="url">URL Encode</option>
          <option value="double-url">Double URL</option>
          <option value="hex">Hex</option>
          <option value="ps-utf16le">PowerShell UTF-16LE</option>
        </select>
      </div>

      <div className="rounded-lg border border-slate-800 bg-[#080d14] p-4 flex-1 flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs text-slate-400">
            {view === "payload" ? `Encoded output (${encoding})` : "Corresponding Sigma detection YAML"}
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={async () => {
                const text = view === "payload" ? output.encoded : output.detectionRule;
                const ok = await copyToClipboard(text);
                toast({ title: ok ? "Copied to clipboard" : "Copy failed", variant: ok ? "success" : "error" });
              }}
              className="inline-flex items-center gap-1 text-xs text-emerald-400 hover:text-emerald-300"
            >
              <Copy className="h-3.5 w-3.5" aria-hidden="true" /> Copy
            </button>
            <button
              type="button"
              onClick={downloadFile}
              className="inline-flex items-center gap-1 text-xs text-slate-300 hover:text-white"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" /> Export
            </button>
          </div>
        </div>
        <pre className="font-mono text-xs text-slate-200 whitespace-pre-wrap break-all leading-relaxed">
          {view === "payload" ? output.encoded : output.detectionRule}
        </pre>

        <div className="border-t border-slate-800/80 pt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-slate-500">
            Lab listener: <code className="font-mono text-emerald-400">{output.listener}</code>
          </span>
          <span className="text-slate-500">For authorized labs & detection testing only.</span>
        </div>
      </div>
    </article>
  );
}
