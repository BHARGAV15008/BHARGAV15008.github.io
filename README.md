# Cybersecurity Portfolio Application

## Overview

This is an advanced full-stack cybersecurity portfolio application showcasing enterprise-level penetration testing skills, AI/ML security research, and professional-grade security tools. The application serves as a comprehensive platform for a cybersecurity expert, ethical hacker, AI engineer, and security researcher, featuring 11 interactive security tools, advanced project showcases, research publications, and professional achievements. Built with modern web technologies, it provides an enterprise-grade demonstration of technical expertise across cybersecurity, networking, AI/ML, data science, malware analysis, and digital forensics domains.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The client is built using React with TypeScript, implementing a single-page application (SPA) architecture. The application uses Wouter for client-side routing and features a cybersecurity-themed design with a dark, matrix-inspired UI. Key architectural decisions include:

- **Component Structure**: Modular React components organized by feature (tools, projects, skills, blog, contact)
- **State Management**: React Query for server state management and React hooks for local state
- **Styling**: TailwindCSS with shadcn/ui components for consistent, accessible UI elements
- **Theme**: Custom cybersecurity-inspired color scheme with matrix green accents and dark backgrounds
- **Responsive Design**: Mobile-first approach with responsive grid layouts

### Backend Architecture  
The server follows an Express.js REST API pattern with TypeScript for type safety. The architecture emphasizes simplicity and modularity:

- **API Structure**: RESTful endpoints organized in a routes module
- **Error Handling**: Centralized error middleware with proper HTTP status codes
- **Logging**: Request/response logging middleware for API monitoring
- **Development Tools**: Vite integration for hot module replacement during development

### Data Layer
The application uses multiple data storage approaches with enhanced content:

- **In-Memory Storage**: Simple MemStorage class for user data with CRUD operations
- **Database Ready**: Drizzle ORM configured for PostgreSQL with migration support
- **Enhanced Static Data**: 
  - **10 Advanced Projects**: Including enterprise AI security systems, quantum cryptography, malware analysis platforms
  - **8 Research Publications**: Covering zero-day research, quantum security, AI adversarial attacks, and advanced threat hunting
  - **28 Professional Skills**: Comprehensive coverage of programming languages, security tools, AI/ML frameworks, and cloud platforms
  - **10 Professional Certifications**: Including OSCP, OSCE, CISSP, GIAC certifications, and AWS Security Specialty
- **Schema Validation**: Zod schemas for runtime type checking and API validation

### Advanced Security Arsenal
The application features 11 professional-grade cybersecurity tools built into the frontend:

**Enterprise Tools:**
- **Advanced Malware Analyzer**: Multi-engine file analysis with YARA rules, behavioral analysis, and threat classification
- **Network Scanner**: Professional network reconnaissance with service enumeration and stealth scanning options
- **Payload Generator**: Advanced payload creation for penetration testing across multiple platforms and encoding schemes
- **Digital Forensics Toolkit**: Registry analysis, memory forensics, and timeline reconstruction tools
- **Threat Intelligence Lookup**: Multi-source IoC reputation analysis with confidence scoring

**Core Security Tools:**
- **JWT Decoder**: Browser-compatible JSON Web Token analysis and visualization
- **Hash Generator**: Web Crypto API-based hashing (SHA1, SHA256, SHA512) with MD5 fallback
- **Base64 Encoder/Decoder**: Text encoding and decoding utilities
- **Password Strength Checker**: Real-time password security analysis with entropy calculation
- **Port Scanner Simulator**: Educational port scanning interface with service detection
- **SQL Injection Payload Generator**: Security testing payload creation tool with context-aware payloads

## External Dependencies

### Core Technologies
- **React 18**: Frontend framework with TypeScript support
- **Express.js**: Backend web framework for Node.js
- **Vite**: Build tool and development server with HMR
- **TailwindCSS**: Utility-first CSS framework for styling

### UI Component Library
- **shadcn/ui**: Collection of accessible React components built on Radix UI primitives
- **Radix UI**: Low-level UI component library for accessibility and customization
- **Lucide React**: Icon library for consistent iconography

### Data Management
- **Drizzle ORM**: Type-safe database ORM with PostgreSQL dialect
- **Neon Database**: Serverless PostgreSQL database service
- **React Query**: Server state management and caching
- **Zod**: Runtime schema validation and TypeScript inference

### Authentication & Forms
- **React Hook Form**: Form handling with validation
- **Hookform Resolvers**: Zod integration for form validation

### Styling & Animation
- **Class Variance Authority**: Utility for creating variant-based component styles
- **clsx**: Conditional CSS class name utility
- **Tailwind Merge**: Utility for merging Tailwind CSS classes

### Development Tools
- **TypeScript**: Static type checking across the entire application
- **ESBuild**: Fast JavaScript bundler for production builds
- **Replit Integration**: Development environment integration with runtime error handling

### External Services
- **Font Integration**: Google Fonts for typography (Inter, JetBrains Mono)
- **FontAwesome 6.4.0**: Icon library for security and technology icons via CDN
- **Professional Achievements Dashboard**: Real-time metrics display with hover animations and achievement highlights
- **Replit Banner**: Development mode integration for Replit environment