import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export const toolResultSchema = z.object({
  type: z.enum(["jwt", "hash", "base64", "password", "sqli"]),
  input: z.string(),
  output: z.string(),
  metadata: z.record(z.any()).optional(),
});

export type ContactForm = z.infer<typeof contactSchema>;
export type ToolResult = z.infer<typeof toolResultSchema>;

// Project types
export interface Project {
  id: string;
  title: string;
  description: string;
  category: "security" | "networking" | "ai-ml" | "data-science" | "systems";
  technologies: string[];
  githubUrl?: string;
  demoUrl?: string;
  stars: number;
  featured: boolean;
}

// Blog post types
export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  readTime: number;
  publishedAt: string;
  imageUrl?: string;
}

// Skill types
export interface Skill {
  name: string;
  level: number;
  category: "programming" | "security" | "ai-ml" | "tools";
}

// Certification types
export interface Certification {
  name: string;
  issuer: string;
  status: "completed" | "in-progress" | "planned";
  validUntil?: string;
}
