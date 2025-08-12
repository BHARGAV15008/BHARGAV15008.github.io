import type { Express } from "express";
import { createServer, type Server } from "http";
import { z } from "zod";
import { contactSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = contactSchema.parse(req.body);
      
      // Here you would typically send an email using nodemailer
      // For now, we'll just log the message and return success
      console.log("Contact form submission:", validatedData);
      
      // In a real implementation, you might:
      // - Send email using nodemailer
      // - Save to database
      // - Send to a service like SendGrid or similar
      
      res.json({ 
        success: true, 
        message: "Message sent successfully!" 
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({
          success: false,
          message: "Validation failed",
          errors: error.errors
        });
      } else {
        res.status(500).json({
          success: false,
          message: "Failed to send message"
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

      // This would be handled by the frontend utility functions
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

      // This would be handled by the frontend utility functions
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

      // Note: Actual port scanning should be implemented carefully
      // and only used on systems you own or have permission to test
      res.json({ 
        success: true, 
        message: "Port scan initiated (frontend implementation)" 
      });
    } catch (error) {
      res.status(500).json({ error: "Port scan failed" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
