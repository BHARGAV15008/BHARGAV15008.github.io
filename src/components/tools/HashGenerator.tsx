import { useState, type ChangeEvent } from "react";
import { Fingerprint, Copy, Upload, CheckCircle2, AlertCircle } from "lucide-react";
import { identifyHash } from "@/src/lib/security";
import {
  copyToClipboard,
  generateHashClient,
  generateHashFromBytes,
  generateHmacSha256,
  type SupportedHashAlgo,
} from "@/src/lib/utils";
import { useToast } from "@/src/components/ui/ToastProvider";

const ALGOS: { value: SupportedHashAlgo | "hmac-sha256" | "sha3-256"; label: string }[] = [
  { value: "sha256", label: "SHA-256" },
  { value: "sha512", label: "SHA-512" },
  { value: "sha1", label: "SHA-1 (legacy)" },
  { value: "md5", label: "MD5 (legacy)" },
  { value: "hmac-sha256", label: "HMAC-SHA256" },
  { value: "sha3-256", label: "SHA3-256 (Server)" },
];

export function HashGenerator() {
  const { toast } = useToast();
  const [input, setInput] = useState("");
  const [hmacKey, setHmacKey] = useState("");
  const [compareHash, setCompareHash] = useState("");
  const [algorithm, setAlgorithm] = useState<SupportedHashAlgo | "hmac-sha256" | "sha3-256">("sha256");
  const [result, setResult] = useState("");
  const [engineUsed, setEngineUsed] = useState("");
  const [fileName, setFileName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!input && algorithm !== "sha3-256") {
      setError("Enter text to hash or choose a file below.");
      setResult("");
      return;
    }
    if (algorithm === "hmac-sha256" && !hmacKey) {
      setError("Enter a secret key for HMAC-SHA256.");
      return;
    }

    setLoading(true);
    setError("");
    setFileName("");

    try {
      if (algorithm === "sha3-256") {
        const res = await fetch("/api/tools/hash", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ input, algorithm: "sha3-256" }),
        });
        const text = await res.text();
        let data: { digest?: string; error?: string } = {};
        try {
          data = text ? JSON.parse(text) : {};
        } catch {
          data = {};
        }
        if (!res.ok || !data.digest) throw new Error(data.error || "Server hashing failed");
        setResult(data.digest);
        setEngineUsed("node:crypto");
      } else if (algorithm === "hmac-sha256") {
        const digest = await generateHmacSha256(input, hmacKey);
        setResult(digest);
        setEngineUsed("Web Crypto");
      } else {
        const digest = await generateHashClient(input, algorithm);
        setResult(digest);
        setEngineUsed(algorithm === "md5" ? "SparkMD5" : "Web Crypto");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to compute hash.");
      setResult("");
    } finally {
      setLoading(false);
    }
  };

  const handleFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (file.size > 25 * 1024 * 1024) {
      setError("File exceeds 25 MB browser hashing limit.");
      return;
    }
    if (algorithm === "hmac-sha256" || algorithm === "sha3-256") {
      setError("File hashing supports MD5, SHA-1, SHA-256, and SHA-512 in browser.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      const digest = await generateHashFromBytes(bytes, algorithm);
      setResult(digest);
      setFileName(file.name);
      setEngineUsed("Local file stream");
    } catch {
      setError("Could not read file for hashing.");
    } finally {
      setLoading(false);
    }
  };

  const candidates = compareHash.trim() ? identifyHash(compareHash) : [];
  const matches =
    Boolean(result && compareHash.trim()) &&
    result.toLowerCase() === compareHash.trim().toLowerCase();

  return (
    <article className="surface-panel rounded-2xl p-6 flex flex-col">
      <div className="flex items-center gap-3 mb-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 shrink-0">
          <Fingerprint className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-slate-100">Hash & HMAC Studio</h3>
          <p className="text-xs text-slate-400">Text/file digests, SHA3-256 API, identifier & matcher</p>
        </div>
      </div>

      <div className="space-y-3 flex-1 flex flex-col">
        <label className="sr-only" htmlFor="hash-input">Text to hash</label>
        <input
          id="hash-input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter text to hash..."
          className="w-full rounded-lg border border-slate-700 bg-[#080d14] px-3 py-2 font-mono text-xs text-slate-100 placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
        />

        <div className="flex gap-2">
          <label className="sr-only" htmlFor="hash-algo">Hash algorithm</label>
          <select
            id="hash-algo"
            value={algorithm}
            onChange={(e) => setAlgorithm(e.target.value as typeof algorithm)}
            className="flex-1 rounded-lg border border-slate-700 bg-[#080d14] px-3 py-2 text-sm text-slate-200 focus:border-emerald-500 focus:outline-none"
          >
            {ALGOS.map((a) => (
              <option key={a.value} value={a.value}>
                {a.label}
              </option>
            ))}
          </select>
          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-700 bg-[#121a27] px-3 py-2 text-xs font-medium text-slate-300 hover:border-emerald-500/40 whitespace-nowrap">
            <Upload className="h-3.5 w-3.5" aria-hidden="true" />
            File
            <input type="file" onChange={handleFile} className="sr-only" aria-label="Choose file to hash" />
          </label>
        </div>

        {algorithm === "hmac-sha256" && (
          <input
            type="text"
            value={hmacKey}
            onChange={(e) => setHmacKey(e.target.value)}
            placeholder="HMAC secret key..."
            aria-label="HMAC secret key"
            className="w-full rounded-lg border border-slate-700 bg-[#080d14] px-3 py-2 font-mono text-xs text-slate-100 placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
          />
        )}

        <button
          type="button"
          onClick={handleGenerate}
          disabled={loading}
          className="w-full rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-[#05120c] hover:bg-emerald-400 disabled:opacity-50 transition-colors"
        >
          {loading ? "Computing..." : "Generate Hash"}
        </button>

        <div className="rounded-lg border border-slate-800 bg-[#080d14] p-3">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs text-slate-500">
              Digest {fileName ? `· ${fileName}` : engineUsed ? `· ${engineUsed}` : ""}
            </span>
            {result && (
              <button
                type="button"
                onClick={async () => {
                  const ok = await copyToClipboard(result);
                  toast({ title: ok ? "Hash copied" : "Copy failed", variant: ok ? "success" : "error" });
                }}
                className="inline-flex items-center gap-1 text-xs text-emerald-400 hover:text-emerald-300"
              >
                <Copy className="h-3 w-3" aria-hidden="true" />
                Copy
              </button>
            )}
          </div>
          {error ? (
            <p className="font-mono text-xs text-rose-400">{error}</p>
          ) : result ? (
            <p className="font-mono text-xs text-emerald-300 break-all">{result}</p>
          ) : (
            <p className="font-mono text-xs text-slate-500">Digest output appears here.</p>
          )}
        </div>

        <div className="pt-2 border-t border-slate-800/80 space-y-2 mt-auto">
          <label className="block text-xs text-slate-400" htmlFor="hash-compare">
            Verify or identify an existing hash
          </label>
          <input
            id="hash-compare"
            type="text"
            value={compareHash}
            onChange={(e) => setCompareHash(e.target.value)}
            placeholder="Paste expected MD5/SHA/bcrypt hash..."
            className="w-full rounded-lg border border-slate-700 bg-[#080d14] px-3 py-2 font-mono text-xs text-slate-100 placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
          />
          {compareHash.trim() && (
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-slate-400">
                Likely: <span className="text-slate-200 font-medium">{candidates[0]?.algorithm}</span>
              </span>
              {result && (
                <span className={`inline-flex items-center gap-1 font-medium ${matches ? "text-emerald-400" : "text-rose-400"}`}>
                  {matches ? (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" /> Match
                    </>
                  ) : (
                    <>
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" /> Mismatch
                    </>
                  )}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
