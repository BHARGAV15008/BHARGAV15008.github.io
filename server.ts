import "dotenv/config";
import crypto from "crypto";
import dns from "dns/promises";
import net from "net";
import fs from "fs";
import path from "path";
import express, { type Request, type Response, type NextFunction } from "express";
import { z } from "zod";
import { calculateSubnet, decodeJWT, isValidIPv4 } from "./src/lib/security.ts";

const app = express();
app.use(express.json({ limit: "1mb" }));

// Minimal security headers without breaking dev preview iframe
app.use((_req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "no-referrer");
  next();
});

// In-memory store for contact receipts (no secrets, bounded size)
interface StoredContact {
  referenceId: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  receivedAt: string;
}
const contactMessages: StoredContact[] = [];

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(120),
  email: z.string().trim().email("Please enter a valid email address").max(160),
  subject: z.string().trim().min(4, "Subject must be at least 4 characters").max(180),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(4000),
});

const hashSchema = z.object({
  input: z.string().max(100_000),
  algorithm: z.enum(["md5", "sha1", "sha256", "sha512", "sha3-256"]),
  hmacKey: z.string().max(1024).optional(),
});

const jwtSchema = z.object({
  token: z.string().trim().min(1, "JWT token is required").max(16_384),
});

const dnsSchema = z.object({
  domain: z
    .string()
    .trim()
    .min(1, "Domain is required")
    .max(253)
    .regex(
      /^(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,63}$/,
      "Enter a valid public domain name (e.g. example.com)",
    ),
});

const subnetSchema = z.object({
  cidr: z.string().trim().min(7).max(20),
});

const portCheckSchema = z.object({
  host: z.string().trim().min(1).max(64),
  ports: z.array(z.number().int().min(1).max(65535)).min(1).max(20),
});

// ---- API Routes ----

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    service: "bhargav-portfolio-api",
    uptimeSeconds: Math.floor(process.uptime()),
  });
});

app.post("/api/contact", (req, res) => {
  const parsed = contactSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      success: false,
      message: "Please fix the highlighted fields.",
      errors: parsed.error.issues.map((issue) => ({
        field: String(issue.path[0] ?? "form"),
        message: issue.message,
      })),
    });
    return;
  }

  const referenceId = `BJ-${crypto.randomBytes(4).toString("hex").toUpperCase()}`;
  const receivedAt = new Date().toISOString();

  if (contactMessages.length >= 200) {
    contactMessages.shift();
  }
  contactMessages.push({
    referenceId,
    ...parsed.data,
    receivedAt,
  });

  res.status(201).json({
    success: true,
    referenceId,
    receivedAt,
    message:
      "Your inquiry was recorded with a reference ID. Automated email forwarding is not enabled on this server yet—use 'Open in Email App' below to send directly to Bhargav's inbox.",
  });
});

app.post("/api/tools/hash", (req, res) => {
  const parsed = hashSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: parsed.error.issues[0]?.message || "Invalid hash request",
    });
    return;
  }
  const { input, algorithm, hmacKey } = parsed.data;
  try {
    const digest = hmacKey
      ? crypto
          .createHmac(algorithm === "sha3-256" ? "sha3-256" : algorithm, hmacKey)
          .update(input, "utf8")
          .digest("hex")
      : crypto.createHash(algorithm).update(input, "utf8").digest("hex");

    res.json({
      algorithm: hmacKey ? `hmac-${algorithm}` : algorithm,
      digest,
      byteLength: digest.length / 2,
      engine: "node:crypto",
    });
  } catch {
    res.status(400).json({ error: `Algorithm "${algorithm}" is not supported on this runtime.` });
  }
});

app.post("/api/tools/jwt-decode", (req, res) => {
  const parsed = jwtSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || "Token is required" });
    return;
  }
  try {
    const decoded = decodeJWT(parsed.data.token);
    res.json({
      success: true,
      ...decoded,
      engine: "server-audit",
    });
  } catch (err) {
    res.status(400).json({
      error: err instanceof Error ? err.message : "Failed to decode JWT",
    });
  }
});

app.post("/api/tools/subnet", (req, res) => {
  const parsed = subnetSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Provide a valid IPv4 CIDR block (e.g. 192.168.1.0/24)" });
    return;
  }
  try {
    const result = calculateSubnet(parsed.data.cidr);
    res.json(result);
  } catch (err) {
    res.status(400).json({
      error: err instanceof Error ? err.message : "Invalid CIDR input",
    });
  }
});

app.post("/api/tools/dns-lookup", async (req, res) => {
  const parsed = dnsSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: parsed.error.issues[0]?.message || "Invalid domain name",
    });
    return;
  }
  const domain = parsed.data.domain.toLowerCase();

  // Safety guard: reject localhost, internal domains, or IP literals
  if (
    domain.endsWith(".local") ||
    domain.endsWith(".localhost") ||
    domain.endsWith(".internal") ||
    domain.endsWith(".arpa") ||
    isValidIPv4(domain)
  ) {
    res.status(400).json({ error: "Private or local hostnames cannot be queried externally." });
    return;
  }

  const settle = async <T,>(fn: () => Promise<T>): Promise<T | null> => {
    try {
      return await Promise.race([
        fn(),
        new Promise<null>((resolve) => setTimeout(() => resolve(null), 3000)),
      ]);
    } catch {
      return null;
    }
  };

  const [a, aaaa, mx, ns, txt, cname] = await Promise.all([
    settle(() => dns.resolve4(domain)),
    settle(() => dns.resolve6(domain)),
    settle(() => dns.resolveMx(domain)),
    settle(() => dns.resolveNs(domain)),
    settle(() => dns.resolveTxt(domain)),
    settle(() => dns.resolveCname(domain)),
  ]);

  const records = {
    A: a || [],
    AAAA: aaaa || [],
    MX: (mx || []).map((r) => (r.exchange ? `${r.priority} ${r.exchange}` : `${r.priority} . (Null MX)`)),
    NS: ns || [],
    TXT: (txt || []).map((chunks) => chunks.join("")),
    CNAME: cname || [],
  };

  const totalRecords = Object.values(records).reduce((sum, arr) => sum + arr.length, 0);

  res.json({
    domain,
    records,
    totalRecords,
    queriedAt: new Date().toISOString(),
    note:
      totalRecords === 0
        ? "No public DNS records returned (domain may not exist or outbound DNS is restricted in this sandbox)."
        : "Resolved via authoritative DNS lookup.",
  });
});

function probeLoopbackPort(port: number, timeoutMs = 450): Promise<boolean> {
  return new Promise((resolve) => {
    const socket = new net.Socket();
    let settled = false;
    const finish = (open: boolean) => {
      if (settled) return;
      settled = true;
      socket.destroy();
      resolve(open);
    };
    socket.setTimeout(timeoutMs);
    socket.once("connect", () => finish(true));
    socket.once("timeout", () => finish(false));
    socket.once("error", () => finish(false));
    socket.connect(port, "127.0.0.1");
  });
}

app.post("/api/tools/port-check", async (req, res) => {
  const parsed = portCheckSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Provide a host and 1–20 valid ports (1–65535)." });
    return;
  }
  const host = parsed.data.host.toLowerCase();
  if (host !== "127.0.0.1" && host !== "localhost") {
    res.status(403).json({
      error:
        "Live TCP checks are restricted to loopback (localhost / 127.0.0.1) for safety and SSRF prevention. Use the Service Knowledge Base and Nmap Builder for external targets.",
    });
    return;
  }

  const uniquePorts = Array.from(new Set(parsed.data.ports)).slice(0, 20);
  const results = await Promise.all(
    uniquePorts.map(async (port) => ({
      port,
      state: (await probeLoopbackPort(port)) ? "open" : "closed",
    })),
  );

  res.json({
    host: "127.0.0.1",
    results,
    checkedAt: new Date().toISOString(),
  });
});

// Return JSON 404 for unknown API endpoints instead of SPA HTML
app.use("/api", (_req, res) => {
  res.status(404).json({ error: "API endpoint not found" });
});

// Express error handler for malformed JSON / unexpected exceptions
app.use(
  (
    err: Error & { status?: number; statusCode?: number; type?: string },
    _req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    if (res.headersSent) {
      next(err);
      return;
    }
    const status = err.status ?? err.statusCode ?? 500;
    const isMalformedJson = status === 400 && err.type === "entity.parse.failed";
    res.status(status).json({
      error: isMalformedJson
        ? "Malformed JSON payload"
        : status >= 400 && status < 500
        ? "Invalid request payload"
        : "Internal server error",
    });
  },
);

async function startServer() {
  const parsedPort = Number(process.env.PORT);
  const port = Number.isInteger(parsedPort) && parsedPort > 0 && parsedPort <= 65535 ? parsedPort : 3000;
  const isProd = process.env.NODE_ENV === "production";

  if (!isProd) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false, ws: false },
      appType: "spa",
    });

    // In middlewareMode with HMR disabled, Vite's injected /@vite/client still calls
    // transport.connect() against port 24678, throwing a WebSocket error behind Cloud Run.
    // Keep all CSS/module helper exports intact while skipping the unused WS connection.
    app.get("/@vite/client", async (_req, res, next) => {
      try {
        const result = await vite.transformRequest("/@vite/client");
        if (!result) {
          next();
          return;
        }
        const patched = result.code.replace(
          "transport.connect(createHMRHandler(handleMessage));",
          "/* HMR WebSocket disabled in middleware mode */",
        );
        res.setHeader("Content-Type", "application/javascript; charset=utf-8");
        res.setHeader("Cache-Control", "no-store");
        res.send(patched);
      } catch (err) {
        next(err);
      }
    });

    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(import.meta.dirname, "dist");
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.use((_req, res) => {
        res.sendFile(path.join(distDir, "index.html"));
      });
    }
  }

  app.listen(port, "0.0.0.0", () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
