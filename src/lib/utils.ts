import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import SparkMD5 from "spark-md5";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

export type SupportedHashAlgo = "md5" | "sha1" | "sha256" | "sha512";

export async function generateHashFromBytes(
  bytes: Uint8Array,
  algorithm: SupportedHashAlgo,
): Promise<string> {
  if (algorithm === "md5") {
    const copy = bytes.slice().buffer;
    return SparkMD5.ArrayBuffer.hash(copy);
  }
  const webCryptoAlgo =
    algorithm === "sha1"
      ? "SHA-1"
      : algorithm === "sha256"
      ? "SHA-256"
      : "SHA-512";
  if (typeof crypto === "undefined" || !crypto.subtle) {
    throw new Error("Web Crypto API is unavailable in this browser context (requires HTTPS or localhost).");
  }
  const digest = await crypto.subtle.digest(webCryptoAlgo, bytes.slice());
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function generateHashClient(
  input: string,
  algorithm: SupportedHashAlgo,
): Promise<string> {
  if (algorithm === "md5") {
    return SparkMD5.hash(input);
  }
  const bytes = new TextEncoder().encode(input);
  return generateHashFromBytes(bytes, algorithm);
}

export async function generateHmacSha256(
  input: string,
  secretKey: string,
): Promise<string> {
  if (typeof crypto === "undefined" || !crypto.subtle) {
    throw new Error("Web Crypto API is unavailable in this browser context (requires HTTPS or localhost).");
  }
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secretKey),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(input));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function generateStrongPassword(options: {
  length: number;
  uppercase: boolean;
  lowercase: boolean;
  numbers: boolean;
  symbols: boolean;
}): string {
  let charset = "";
  const required: string[] = [];
  const lower = "abcdefghijkmnopqrstuvwxyz";
  const upper = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  const nums = "23456789";
  const syms = "!@#$%^&*()-_=+[]{}?";

  // Rejection sampling eliminates modulo bias
  const randomIndex = (max: number) => {
    const buf = new Uint32Array(1);
    const limit = Math.floor(0x100000000 / max) * max;
    let value: number;
    do {
      crypto.getRandomValues(buf);
      value = buf[0];
    } while (value >= limit);
    return value % max;
  };

  if (options.lowercase) {
    charset += lower;
    required.push(lower[randomIndex(lower.length)]);
  }
  if (options.uppercase) {
    charset += upper;
    required.push(upper[randomIndex(upper.length)]);
  }
  if (options.numbers) {
    charset += nums;
    required.push(nums[randomIndex(nums.length)]);
  }
  if (options.symbols) {
    charset += syms;
    required.push(syms[randomIndex(syms.length)]);
  }
  if (!charset) charset = lower + upper + nums;

  const targetLen = Math.max(8, Math.min(64, options.length));
  const chars: string[] = [...required];
  while (chars.length < targetLen) {
    chars.push(charset[randomIndex(charset.length)]);
  }
  // Fisher-Yates shuffle with CSPRNG
  for (let i = chars.length - 1; i > 0; i--) {
    const j = randomIndex(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.join("");
}
