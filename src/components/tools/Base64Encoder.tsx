import { useState } from "react";
import { ArrowLeftRight, Copy, Code2 } from "lucide-react";
import { transformEncoding, type EncodingFormat } from "@/src/lib/security";
import { copyToClipboard } from "@/src/lib/utils";
import { useToast } from "@/src/components/ui/ToastProvider";

const FORMATS: { value: EncodingFormat; label: string }[] = [
  { value: "base64", label: "Base64" },
  { value: "base64url", label: "Base64URL" },
  { value: "hex", label: "Hexadecimal" },
  { value: "url", label: "URL Encode" },
  { value: "double-url", label: "Double URL" },
  { value: "rot13", label: "ROT13" },
  { value: "binary", label: "Binary" },
  { value: "ps-utf16le", label: "PowerShell UTF-16LE" },
];

export function Base64Encoder() {
  const { toast } = useToast();
  const [format, setFormat] = useState<EncodingFormat>("base64");
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const run = (mode: "encode" | "decode") => {
    if (!input.trim()) {
      setError("Enter text or encoded data first.");
      setOutput("");
      return;
    }
    try {
      setOutput(transformEncoding(input, format, mode));
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Conversion failed.");
      setOutput("");
    }
  };

  const swap = () => {
    setInput(output);
    setOutput("");
    setError("");
  };

  const handleCopy = async () => {
    if (!output) return;
    const ok = await copyToClipboard(output);
    toast({
      title: ok ? "Copied output" : "Copy failed",
      variant: ok ? "success" : "error",
    });
  };

  return (
    <article className="surface-panel rounded-2xl p-6 flex flex-col">
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 shrink-0">
            <Code2 className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-100">Multi-Format Encoder</h3>
            <p className="text-xs text-slate-400">UTF-8 safe Base64, Base64URL, Hex, URL, ROT13, Binary</p>
          </div>
        </div>
      </div>

      <div className="space-y-3 flex-1 flex flex-col">
        <div className="flex flex-col sm:flex-row gap-2">
          <label className="sr-only" htmlFor="encoder-format">Encoding format</label>
          <select
            id="encoder-format"
            value={format}
            onChange={(e) => {
              setFormat(e.target.value as EncodingFormat);
              if (error) setError("");
            }}
            className="flex-1 rounded-lg border border-slate-700 bg-[#080d14] px-3 py-2 text-sm text-slate-200 focus:border-emerald-500 focus:outline-none"
          >
            {FORMATS.map((f) => (
              <option key={f.value} value={f.value}>
                {f.label}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={swap}
            disabled={!output}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-700 px-3 py-2 text-xs font-medium text-slate-300 hover:border-slate-500 disabled:opacity-40 transition-colors whitespace-nowrap"
          >
            <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
            Swap
          </button>
        </div>

        <label className="sr-only" htmlFor="encoder-input">Input text</label>
        <textarea
          id="encoder-input"
          rows={3}
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            if (error) setError("");
          }}
          placeholder="Enter plaintext or encoded payload..."
          className="w-full rounded-lg border border-slate-700 bg-[#080d14] px-3 py-2.5 font-mono text-xs text-slate-100 placeholder-slate-500 focus:border-emerald-500 focus:outline-none resize-y"
        />

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => run("encode")}
            className="rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-[#05120c] hover:bg-emerald-400 transition-colors"
          >
            Encode
          </button>
          <button
            type="button"
            onClick={() => run("decode")}
            className="rounded-lg border border-slate-700 bg-[#121a27] px-4 py-2 text-sm font-medium text-slate-200 hover:border-emerald-500/50 hover:text-emerald-300 transition-colors"
          >
            Decode
          </button>
        </div>

        <div className="rounded-lg border border-slate-800 bg-[#080d14] p-3 min-h-[88px] flex-1 flex flex-col">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs text-slate-500">Output</span>
            {output && (
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1 text-xs text-emerald-400 hover:text-emerald-300"
              >
                <Copy className="h-3 w-3" aria-hidden="true" />
                Copy
              </button>
            )}
          </div>
          {error ? (
            <p className="font-mono text-xs text-rose-400">{error}</p>
          ) : output ? (
            <p className="font-mono text-xs text-emerald-300 break-all whitespace-pre-wrap">{output}</p>
          ) : (
            <p className="font-mono text-xs text-slate-500">Converted output appears here.</p>
          )}
        </div>
      </div>
    </article>
  );
}
