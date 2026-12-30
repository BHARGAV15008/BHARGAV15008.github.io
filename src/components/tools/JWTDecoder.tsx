import { useState } from "react";
import { KeyRound, Copy, AlertTriangle, CheckCircle2 } from "lucide-react";
import { decodeJWT, encodeBase64Url, type DecodedJWT } from "@/src/lib/security";
import { copyToClipboard } from "@/src/lib/utils";
import { useToast } from "@/src/components/ui/ToastProvider";

function createSampleJwt(): string {
  const now = Math.floor(Date.now() / 1000);
  const header = encodeBase64Url(JSON.stringify({ alg: "HS256", typ: "JWT", kid: "sec-2026-01" }));
  const payload = encodeBase64Url(
    JSON.stringify({
      sub: "bhargav.jani",
      role: "security-engineer",
      scope: ["read:intel", "run:scans"],
      iat: now - 300,
      exp: now + 3600,
    }),
  );
  return `${header}.${payload}.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c`;
}

export function JWTDecoder() {
  const { toast } = useToast();
  const [token, setToken] = useState("");
  const [decoded, setDecoded] = useState<DecodedJWT | null>(null);
  const [error, setError] = useState("");

  const handleDecode = (raw = token) => {
    if (!raw.trim()) {
      setError("Paste a JWT token to inspect.");
      setDecoded(null);
      return;
    }
    try {
      const result = decodeJWT(raw);
      setDecoded(result);
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to decode JWT.");
      setDecoded(null);
    }
  };

  const loadSample = () => {
    const sample = createSampleJwt();
    setToken(sample);
    handleDecode(sample);
  };

  return (
    <article className="surface-panel rounded-2xl p-6 flex flex-col">
      <div className="flex items-start justify-between gap-2 mb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 shrink-0">
            <KeyRound className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-100">JWT Auditor</h3>
            <p className="text-xs text-slate-400">Decode claims, check expiry & flag alg:none risks</p>
          </div>
        </div>
        <button
          type="button"
          onClick={loadSample}
          className="text-xs font-medium text-emerald-400 hover:text-emerald-300 whitespace-nowrap shrink-0"
        >
          Load sample
        </button>
      </div>

      <div className="space-y-3 flex-1 flex flex-col">
        <label className="sr-only" htmlFor="jwt-input">JWT Token</label>
        <textarea
          id="jwt-input"
          rows={3}
          value={token}
          onChange={(e) => setToken(e.target.value)}
          placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
          className="w-full rounded-lg border border-slate-700 bg-[#080d14] px-3 py-2.5 font-mono text-xs text-slate-100 placeholder-slate-500 focus:border-emerald-500 focus:outline-none resize-y"
        />

        <button
          type="button"
          onClick={() => handleDecode()}
          className="w-full rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-[#05120c] hover:bg-emerald-400 transition-colors"
        >
          Decode & Audit Token
        </button>

        <div className="rounded-lg border border-slate-800 bg-[#080d14] p-3 flex-1 min-h-[160px] max-h-[280px] overflow-y-auto space-y-3">
          {error && <p className="font-mono text-xs text-rose-400">{error}</p>}

          {decoded ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2 text-xs">
                <span
                  className={`inline-flex items-center gap-1.5 font-medium ${
                    decoded.status === "valid-format"
                      ? "text-emerald-400"
                      : decoded.status === "expired"
                      ? "text-amber-400"
                      : "text-rose-400"
                  }`}
                >
                  {decoded.status === "valid-format" ? (
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  {decoded.status === "valid-format"
                    ? "Active structure"
                    : decoded.status === "expired"
                    ? "Expired token"
                    : "Security review needed"}
                </span>
                <button
                  type="button"
                  onClick={async () => {
                    const ok = await copyToClipboard(JSON.stringify(decoded.payload, null, 2));
                    toast({ title: ok ? "Payload copied" : "Copy failed", variant: ok ? "success" : "error" });
                  }}
                  className="inline-flex items-center gap-1 text-slate-400 hover:text-emerald-300"
                >
                  <Copy className="h-3 w-3" aria-hidden="true" />
                  Copy payload
                </button>
              </div>

              {decoded.warnings.length > 0 && (
                <ul className="space-y-1 text-xs text-amber-300 bg-amber-500/10 rounded-lg p-2.5">
                  {decoded.warnings.map((w) => (
                    <li key={w}>{w}</li>
                  ))}
                </ul>
              )}

              <div>
                <p className="text-xs font-medium text-sky-400 mb-1">Header</p>
                <pre className="font-mono text-xs text-slate-300 whitespace-pre-wrap break-all">
                  {JSON.stringify(decoded.header, null, 2)}
                </pre>
              </div>
              <div>
                <p className="text-xs font-medium text-emerald-400 mb-1">Payload</p>
                <pre className="font-mono text-xs text-slate-200 whitespace-pre-wrap break-all">
                  {JSON.stringify(decoded.payload, null, 2)}
                </pre>
              </div>
              {decoded.expiresAt && (
                <p className="text-xs text-slate-400 font-mono">
                  exp: {decoded.expiresAt}
                </p>
              )}
            </>
          ) : (
            !error && (
              <p className="font-mono text-xs text-slate-500">
                Decoded header, payload, and security checks appear here. Parsing runs locally in your browser.
              </p>
            )
          )}
        </div>
      </div>
    </article>
  );
}
