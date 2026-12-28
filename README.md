<div align="center">

![Bhargav Jani - Cybersecurity & AI Portfolio](docs/images/hero-banner.svg)

# `BJ_SEC` — Cybersecurity, Ethical Hacking & AI/ML Portfolio

**Built by [Bhargav Jani (`BHARGAV15008`)](https://github.com/BHARGAV15008)**

[![React 18](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Express.js](https://img.shields.io/badge/Express.js-4.21-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-00FF41?style=for-the-badge)](LICENSE)

[![GitHub](https://img.shields.io/badge/GitHub-BHARGAV15008-181717?style=flat-square&logo=github)](https://github.com/BHARGAV15008)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Bhargav%20Jani-0A66C2?style=flat-square&logo=linkedin)](https://www.linkedin.com/in/bhargav-jani-77334319b)

</div>

---

## Overview

An advanced, hacker-built full-stack cybersecurity and AI/ML portfolio platform featuring a live HTML5 Matrix digital rain backdrop, CRT scanline & cyber-grid aesthetics, an interactive SSH-style command terminal, and **11 client-side security tools** for penetration testing, cryptography, malware analysis, and digital forensics.

---

## Interactive Terminal Demo

![Interactive Hacker Terminal Preview](docs/images/terminal-demo.svg)

Visitors can interact directly with the built-in shell (`root@bhargav15008:~#`) on the home page using keyboard history (`↑` / `↓`) or quick-exec chips:

| Command | Description |
| :--- | :--- |
| `help` | Lists all available terminal commands |
| `whoami` | Displays operator identity, GitHub, LinkedIn, and active status |
| `cat profile.json` | Prints structured JSON cybersecurity profile |
| `skills` | Lists offensive security, AI/ML, and systems engineering stack |
| `projects` | Summarizes featured security & AI repositories |
| `ls` | Lists virtual portfolio directories and files |
| `goto <route>` | Navigates directly to `home`, `projects`, `tools`, `skills`, `blog`, or `contact` |
| `clear` | Clears the terminal buffer |

---

## Advanced Security Arsenal (11 Tools)

### Enterprise & Recon Modules
- **Malware Analyzer** — Computes real client-side `MD5` (`spark-md5`), `SHA-1`, and `SHA-256` (Web Crypto API) file hashes, inspects file types, and simulates multi-engine AV + YARA rule matching.
- **Network Scanner** — Simulates TCP SYN / stealth / aggressive port & service enumeration with CVE annotations.
- **Payload Generator** — Generates multi-platform reverse shells, bind shells, `msfvenom` commands, and web shells with listener snippets.
- **Digital Forensics Toolkit** — Simulates Windows Registry, Memory, and NTFS `$MFT` timeline artifact extraction.
- **Threat Intelligence Lookup** — Auto-detects IoC types (IP, domain, URL, hash, email) and displays reputation, risk score, and MITRE ATT&CK mappings.

### Core Utilities
- **JWT Decoder** — Base64url-padded, UTF-8 safe JSON Web Token header/payload/signature inspector.
- **Hash Generator** — Real `MD5`, `SHA-1`, `SHA-256`, and `SHA-512` digest generator.
- **Base64 Encode/Decode** — UTF-8 safe Base64 encoder and decoder.
- **Password Strength Checker** — Real-time entropy and policy check analyzer.
- **SQLi Payload Generator** — Database-specific (MySQL, PostgreSQL, MSSQL, Oracle) penetration testing payload reference.
- **Port Scanner** — Interactive common-port scanner simulation.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 18, TypeScript, Wouter, TanStack React Query, React Hook Form, Zod |
| **UI & Styling** | TailwindCSS, shadcn/ui, Radix UI Primitives, Lucide React, Framer Motion |
| **Cryptography & Utils** | Web Crypto API (`crypto.subtle`), `spark-md5`, `clsx`, `tailwind-merge` |
| **Backend** | Node.js, Express.js, TypeScript, Zod Validation, HTTP Server |
| **Database / ORM** | Drizzle ORM, PostgreSQL (`@neondatabase/serverless`), `drizzle-kit` |
| **Build & Tooling** | Vite 5 (with manual chunk splitting), `esbuild`, `tsx`, PostCSS |

---

## Project Structure

```text
Portfolio/
├── client/
│   ├── index.html                    # Entry HTML & Google Fonts / FontAwesome
│   └── src/
│       ├── components/
│       │   ├── effects/              # HTML5 Canvas MatrixRain background
│       │   ├── layout/               # Navbar, Footer
│       │   ├── sections/             # Hero, InteractiveTerminal, Achievements, TechStack
│       │   ├── tools/                # 11 interactive cybersecurity tools
│       │   ├── projects/             # Project cards & category filters
│       │   ├── blog/                 # Blog cards & article reader modal
│       │   ├── skills/               # Skill progress bars & certifications
│       │   └── ui/                   # shadcn/ui + Radix primitives
│       ├── lib/                      # Constants, types, QueryClient, crypto/JWT utils
│       └── pages/                    # Home, Projects, Tools, Skills, Blog, Contact, 404
├── server/
│   ├── index.ts                      # Express server, logging & error middleware
│   ├── routes.ts                     # REST API endpoints (/api/contact, /api/tools/*)
│   ├── storage.ts                    # Storage interface (MemStorage)
│   └── vite.ts                       # Vite dev middleware & static production serving
├── shared/
│   └── schema.ts                     # Shared Zod schemas & TypeScript interfaces
├── docs/images/                      # README SVG showcase banners
├── .env.example                      # Safe environment variable template (no secrets)
├── .gitignore                        # Excludes .env, keys, certs, DBs, logs, build artifacts
└── LICENSE                           # MIT License (Bhargav Jani)
```

---

## Getting Started

### Prerequisites
- **Node.js** `>= 18.x`
- **npm** `>= 9.x`

### 1. Clone & Install
```bash
git clone https://github.com/BHARGAV15008/Portfolio.git
cd Portfolio
npm install
```

### 2. Configure Environment Variables
Copy the safe template and customize it locally (`.env` is gitignored and never committed):
```bash
cp .env.example .env
```

Available variables:
- `PORT` — Server port (defaults to `5000`)
- `NODE_ENV` — `development` or `production`
- `DATABASE_URL` — Optional PostgreSQL connection string (only required for `npm run db:push`)

### 3. Run in Development
```bash
npm run dev
```
Open `http://localhost:5000` in your browser.

### 4. Typecheck & Production Build
```bash
npm run check   # TypeScript typecheck (tsc)
npm run build   # Builds client (dist/public) and server (dist/index.js)
npm run start   # Runs production server
```

---

## Security & Secret Hygiene

- **Zero Hardcoded Secrets**: All configuration such as `PORT` and `DATABASE_URL` is read from `process.env`.
- **Protected `.gitignore`**: `.env`, `.env.*`, `*.pem`, `*.key`, `*.p12`, `*.pfx`, `*.crt`, `secrets.*`, `credentials.*`, `config.local.*`, `*.db`, `*.sqlite`, and `*.log` are strictly excluded from version control.

---

## Connect

- **GitHub**: [@BHARGAV15008](https://github.com/BHARGAV15008)
- **LinkedIn**: [Bhargav Jani](https://www.linkedin.com/in/bhargav-jani-77334319b)

---

## License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.
