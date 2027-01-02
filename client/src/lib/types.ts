export interface Project {
  id: string;
  title: string;
  description: string;
  category: "security" | "networking" | "ai-ml" | "data-science" | "systems";
  technologies: string[];
  githubUrl?: string;
  demoUrl?: string;
  imageUrl?: string;
  details?: string;
  screenshots?: string[];
  stars: number;
  featured: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  readTime: number;
  publishedAt: string;
  imageUrl?: string;
  screenshots?: string[];
}

export interface Skill {
  name: string;
  level: number;
  category: "programming" | "security" | "networking" | "ai-ml" | "tools";
}

export interface Certification {
  name: string;
  issuer: string;
  status: "completed" | "in-progress" | "planned";
  validUntil?: string;
}

export interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ToolResult {
  type: "jwt" | "hash" | "base64" | "password" | "sqli";
  input: string;
  output: string;
  metadata?: Record<string, any>;
}
