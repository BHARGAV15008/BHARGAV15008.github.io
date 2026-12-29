import type { Express } from "express";
import { createServer, type Server } from "http";
import nodemailer from "nodemailer";
import { z } from "zod";
import { contactSchema } from "@shared/schema";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isSmtpConfigured(): boolean {
  const { SMTP_HOST, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return false;
  if (SMTP_USER === "your-email@gmail.com" || SMTP_PASS === "your-app-password") {
    return false;
  }
  return true;
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = contactSchema.parse(req.body);

      if (isSmtpConfigured()) {
        const port = parseInt(process.env.SMTP_PORT || "587", 10);
        const secure = process.env.SMTP_SECURE === "true" || port === 465;

        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST,
          port,
          secure,
          auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
          },
        });

        const toEmail = process.env.CONTACT_TO_EMAIL || process.env.SMTP_USER!;

        await transporter.sendMail({
          from: `"Portfolio Contact" <${process.env.SMTP_USER}>`,
          to: toEmail,
          replyTo: validatedData.email,
          subject: `[BHARGAV15008 Portfolio] ${validatedData.subject}`,
          text: [
            `New contact form submission:`,
            `Name: ${validatedData.name}`,
            `Email: ${validatedData.email}`,
            `Subject: ${validatedData.subject}`,
            ``,
            `Message:`,
            validatedData.message,
          ].join("\n"),
          html: `
            <div style="font-family: monospace; background: #020612; color: #e2e8f0; padding: 20px; border: 1px solid #00ff41; border-radius: 8px;">
              <h2 style="color: #00ff41; margin-top: 0;">&gt;_ New Portfolio Contact Submission</h2>
              <p><strong>Name:</strong> ${escapeHtml(validatedData.name)}</p>
              <p><strong>Email:</strong> ${escapeHtml(validatedData.email)}</p>
              <p><strong>Subject:</strong> ${escapeHtml(validatedData.subject)}</p>
              <hr style="border-color: #1e293b;" />
              <p style="white-space: pre-wrap;">${escapeHtml(validatedData.message)}</p>
            </div>
          `,
        });

        return res.json({
          success: true,
          delivered: true,
          message: "Message sent successfully!",
        });
      }

      // Fallback when SMTP env vars are not yet configured in .env
      console.warn(
        "[contact] SMTP not configured (set SMTP_HOST, SMTP_USER, SMTP_PASS in .env). Logging submission locally."
      );
      console.log("Contact form submission:", validatedData);

      res.json({
        success: true,
        delivered: false,
        message: "Message received (configure SMTP in .env for email delivery).",
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({
          success: false,
          message: "Validation failed",
          errors: error.errors,
        });
      } else {
        console.error("[contact] Failed to process message:", error);
        res.status(500).json({
          success: false,
          message: "Failed to send message",
        });
      }
    }
  });

  // Tool endpoints for security tools
  app.post("/api/tools/jwt-decode", (req, res) => {
    try {
      const { token } = req.body;
      if (!token) {
        return res.status(400).json({ error: "Token is required" });
      }

      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to decode JWT" });
    }
  });

  app.post("/api/tools/hash", (req, res) => {
    try {
      const { input, algorithm } = req.body;
      if (!input || !algorithm) {
        return res.status(400).json({ error: "Input and algorithm are required" });
      }

      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to generate hash" });
    }
  });

  app.post("/api/tools/port-scan", (req, res) => {
    try {
      const { host, startPort, endPort } = req.body;
      if (!host || !startPort || !endPort) {
        return res.status(400).json({ error: "All fields are required" });
      }

      res.json({
        success: true,
        message: "Port scan initiated (frontend implementation)",
      });
    } catch (error) {
      res.status(500).json({ error: "Port scan failed" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
