export type ProjectCategory =
  | "security"
  | "networking"
  | "ai-ml"
  | "data-science"
  | "systems";

export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  architectureNote: string;
  category: ProjectCategory;
  technologies: string[];
  githubUrl: string;
  demoUrl?: string;
  stars?: number;
  forks?: number;
  featured: boolean;
  year: string;
  period?: string;
  highlights: string[];
}

export interface ArchiveRepo {
  name: string;
  url: string;
  language?: string;
  summary: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  location?: string;
  period: string;
  bullets: string[];
  technologies: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score?: string;
  coursework?: string;
}

export interface PublicationItem {
  venue: string;
  title: string;
  note: string;
}

export interface ResumeDocument {
  id: string;
  label: string;
  subtitle: string;
  url: string;
  fileName: string;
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
  svgVariant?: "threat" | "zero-day" | "quantum" | "adversarial";
  codeSnippet?: {
    language: string;
    label: string;
    code: string;
  };
  keyTakeaways: string[];
}

export interface Skill {
  name: string;
  level: number;
  category: "programming" | "security" | "ai-ml" | "tools";
}

export interface Certification {
  name: string;
  issuer: string;
  status: "completed" | "in-progress" | "planned";
  validUntil?: string;
}

export interface ContactSubmission {
  name: string;
  email: string;
  subject: string;
  message: string;
}
