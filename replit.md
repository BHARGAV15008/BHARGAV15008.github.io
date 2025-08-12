# Cybersecurity Portfolio Application

## Overview

This is a full-stack cybersecurity portfolio application showcasing penetration testing skills, AI/ML projects, and security tools. The application serves as a professional portfolio for a cybersecurity expert, ethical hacker, and AI engineer, featuring interactive security tools, project showcases, and educational content. Built with modern web technologies, it provides a comprehensive platform for demonstrating technical expertise across cybersecurity, networking, AI/ML, and data science domains.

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
The application uses multiple data storage approaches:

- **In-Memory Storage**: Simple MemStorage class for user data with CRUD operations
- **Database Ready**: Drizzle ORM configured for PostgreSQL with migration support
- **Static Data**: Project, blog, and skill data stored as TypeScript constants for fast access
- **Schema Validation**: Zod schemas for runtime type checking and API validation

### Security Tools Integration
The application features interactive cybersecurity tools built into the frontend:

- **JWT Decoder**: Client-side JSON Web Token analysis and visualization
- **Hash Generator**: Multiple cryptographic hash algorithm support (MD5, SHA1, SHA256, SHA512)
- **Base64 Encoder/Decoder**: Text encoding and decoding utilities
- **Password Strength Checker**: Real-time password security analysis
- **Port Scanner Simulator**: Educational port scanning interface
- **SQL Injection Payload Generator**: Security testing payload creation tool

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
- **Font Integration**: Google Fonts for typography (Inter, JetBrains Mono, Architects Daughter)
- **FontAwesome**: Icon library for security and technology icons
- **Replit Banner**: Development mode integration for Replit environment