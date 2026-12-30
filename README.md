# Bhargav Jani — Cybersecurity & AI Portfolio

Portfolio web application for **Bhargav Jani** (`BHARGAV15008`), M.Tech CSE student at IIIT Delhi specializing in AI/ML, cybersecurity, network forensics, and full-stack engineering. Includes an interactive terminal, project showcase, technical writeups, downloadable PDF resumes, and an 11-tool interactive security analysis workbench backed by a hardened Express API.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 19, TypeScript, Vite 8, Tailwind CSS v4 (`@tailwindcss/vite`), Wouter |
| **UI & Icons** | Lucide React, `clsx`, `tailwind-merge` |
| **Backend & API** | Node.js, Express 4, Zod 4, `tsx`, `dotenv` |
| **Security & Crypto** | Node `crypto`, `dns/promises`, `net`, `spark-md5`, custom deterministic analysis utilities |
| **AI Integration** | `@google/genai` (server-side Gemini API capability) |
| **Testing & Tooling** | `node:test` + `node:assert/strict` (via `tsx --test`), TypeScript `tsc --noEmit` |

---

## Features & Pages

- **Home (`/`)**: Hero introduction, featured research & projects, and an interactive terminal (`InteractiveTerminal`).
- **Projects (`/projects`)**: Filterable showcase of cybersecurity, AI/ML, and full-stack projects.
- **Security Tools (`/tools`)**: 11 interactive security analysis tools with category filtering and search.
- **Skills (`/skills`)**: Technical skills across security operations, AI/ML, networking, and software engineering.
- **Blog (`/blog`)**: Technical writeups covering AI security, container security, malware analysis, and network defense.
- **Contact (`/contact`)**: Validated contact inquiry form (`POST /api/contact`) with reference ID generation and email handoff.
- **Resume Modal**: Quick-view and downloadable PDF resumes (ATS, Machine Learning & AI, Networking & Cybersecurity) served from `public/assets/aistudio/`.

---

## Screenshots

### Home (`/`)
Hero section highlighting Bhargav Jani's cybersecurity & AI research metrics, quick navigation CTAs, and the Interactive Command Shell.

![Home Page](docs/screenshots/home.png)

### Security Analysis Tools (`/tools`)
Interactive Security Workbench featuring 11 deterministic client-side and server-backed tools with category filtering and search.

![Security Tools Page](docs/screenshots/tools.png)

### Projects (`/projects`)
Filterable showcase of cybersecurity, AI/ML, and full-stack engineering projects.

![Projects Page](docs/screenshots/projects.png)

### Skills (`/skills`)
Structured breakdown of technical capabilities across security operations, AI/ML, networking, and full-stack development.

![Skills Page](docs/screenshots/skills.png)

### Writeups & Blog (`/blog`)
Technical articles and research writeups covering AI security, container security, malware analysis, and network defense.

![Blog Page](docs/screenshots/blog.png)

### Contact (`/contact`)
Validated inquiry form backed by `POST /api/contact` with `BJ-*` reference ID generation and direct email handoff.

![Contact Page](docs/screenshots/contact.png)

---

## Interactive Security Workbench (11 Tools)

| Category | Tool |
| --- | --- |
| **Analysis & IR** | Static Malware Triage Engine |
| **Analysis & IR** | Digital Forensics & Log Analyzer |
| **Analysis & IR** | IOC & Threat Intel Analyzer |
| **Network** | Network Recon Workbench (Subnet CIDR calculator & DNS lookup) |
| **Network** | Port & Service Analyzer (Safe loopback TCP check & service reference) |
| **Crypto & Encoding** | Hash & HMAC Studio (`md5`, `sha1`, `sha256`, `sha512`, `sha3-256`) |
| **Crypto & Encoding** | Multi-Format Encoder (Base64, Base64URL, Hex, URL, ROT13, Binary, PowerShell UTF-16LE) |
| **Crypto & Encoding** | Password Auditor (Entropy & strength evaluation) |
| **AppSec & Labs** | JWT Auditor (Header/payload decode, `alg:none` & expiry warnings) |
| **AppSec & Labs** | SQLi Reference & Fix Lab |
| **AppSec & Labs** | Purple-Team Payload & Detection Workbench |

---

## API Endpoints

All API routes are defined in [`server.ts`](server.ts) with Zod input validation and security headers (`X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`):

- `GET /api/health` — Service health & uptime status
- `POST /api/contact` — Validates inquiry fields and issues a `BJ-*` reference ID
- `POST /api/tools/hash` — Computes cryptographic hashes or HMAC digests using `node:crypto`
- `POST /api/tools/jwt-decode` — Decodes and audits JWT tokens server-side
- `POST /api/tools/subnet` — Calculates IPv4 CIDR subnet boundaries
- `POST /api/tools/dns-lookup` — Resolves public `A`, `AAAA`, `MX`, `NS`, `TXT`, and `CNAME` records (blocks local/internal domains)
- `POST /api/tools/port-check` — Probes TCP ports strictly on loopback (`127.0.0.1` / `localhost`) for SSRF safety

---

## Project Structure

```text
.
├── public/assets/aistudio/   # Downloadable PDF resumes & static assets
├── src/
│   ├── assets/images/        # Hero and blog cover images
│   ├── components/
│   │   ├── layout/           # Navbar, Footer
│   │   ├── modals/           # ResumeModal
│   │   ├── sections/         # InteractiveTerminal
│   │   ├── tools/            # 11 interactive security tool components
│   │   └── ui/               # Modal, SafeImage, ToastProvider
│   ├── lib/
│   │   ├── data.ts           # Portfolio projects, skills, and blog data
│   │   ├── security.ts       # Deterministic security & crypto helpers
│   │   ├── security.test.ts  # Unit & regression tests (node:test)
│   │   ├── types.ts          # Shared TypeScript interfaces
│   │   └── utils.ts          # Utility helpers
│   ├── pages/                # Route views (Home, Projects, Tools, Skills, Blog, Contact, NotFound)
│   ├── App.tsx               # App router & layout shell
│   ├── index.css             # Tailwind CSS v4 entry
│   └── main.tsx              # React DOM mount
├── server.ts                 # Express server + Vite middleware / static dist serving
├── index.html                # HTML shell & metadata
├── vite.config.ts            # Vite + Tailwind + asset copy plugin config
├── tsconfig.json             # TypeScript configuration
├── .env.example              # Environment variable template
├── .gitignore                # Git ignore rules
└── LICENSE                   # MIT License
```

---

## Getting Started

### Prerequisites

- **Node.js** (v20+ recommended) and **npm**

### Installation

```bash
npm install --legacy-peer-deps
```

### Environment Variables

Copy `.env.example` to `.env` (or `.env.local`) and configure values as needed:

```bash
cp .env.example .env
```

- `GEMINI_API_KEY`: Gemini API key (if using server-side Gemini AI features)
- `APP_URL`: Public deployment URL
- `PORT`: Server port (defaults to `3000`)

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Express + Vite development server on port `3000` |
| `npm run build` | Builds the production client bundle into `dist/` |
| `npm run preview` | Previews the production Vite build |
| `npm run lint` | Runs TypeScript type-checking (`tsc --noEmit`) |
| `npm test` | Runs all 13 security & utility unit tests (`tsx --test src/lib/security.test.ts`) |
| `NODE_ENV=production npm start` | Serves the built `dist/` bundle via Express |

---

## License

This project is licensed under the **MIT License** — see [LICENSE](LICENSE) for details.
