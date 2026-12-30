import type {
  ArchiveRepo,
  BlogPost,
  Certification,
  EducationItem,
  ExperienceItem,
  Project,
  PublicationItem,
  ResumeDocument,
  Skill,
} from "./types";

export const HERO_IMAGE = "/src/assets/images/hero_cyber_workspace_1798475617337.jpg";

export const PROFILE = {
  name: "Bhargav Jani",
  handle: "BHARGAV15008",
  role: "AI/ML Engineer · Cybersecurity & Network Systems Specialist · Full-Stack Developer",
  location: "New Delhi, India",
  email: "bhargavjani008@gmail.com",
  phone: "+91-7984886473",
  github: "https://github.com/BHARGAV15008",
  linkedin: "https://www.linkedin.com/in/bhargav-jani-77334319b",
  availability: "Open to AI/ML, cybersecurity engineering, VAPT, and research collaborations",
  summary:
    "M.Tech Computer Science student at IIIT Delhi with 1+ year of industry experience across AI/ML, computer vision, networking, applied cryptography, and cybersecurity (VAPT)—building real-time detection systems, full-stack platforms, and high-throughput security analytics.",
};

export const RESUME_DOCUMENTS: ResumeDocument[] = [
  {
    id: "ats",
    label: "ATS Resume",
    subtitle: "Full profile spanning AI/ML, cybersecurity, networking, and full-stack engineering",
    url: "/assets/aistudio/Bhargav_Jani_-_ATS_Resume_fecd7a5b.pdf",
    fileName: "Bhargav_Jani_-_ATS_Resume.pdf",
  },
  {
    id: "ml-ai",
    label: "Machine Learning & AI Resume",
    subtitle: "Focused on deep learning, computer vision, MLOps, and traffic classification",
    url: "/assets/aistudio/Bhargav_Jani_-_Machine_Learning___AI_Resume_b9242a53.pdf",
    fileName: "Bhargav_Jani_-_Machine_Learning_AI_Resume.pdf",
  },
  {
    id: "cyber",
    label: "Networking & Cybersecurity Resume",
    subtitle: "Focused on VAPT, SOC/NDR engineering, packet forensics, and cryptography",
    url: "/assets/aistudio/Bhargav_Jani_-_Networking___Cybersecurity_Resume_322b4d03.pdf",
    fileName: "Bhargav_Jani_-_Networking_Cybersecurity_Resume.pdf",
  },
];

// Unified metrics sourced directly from Bhargav Jani's resumes
export const KEY_METRICS = [
  { label: "Vulnerabilities Found", value: "50+", detail: "C-DAC Noida & VAPT Audits" },
  { label: "Vision Model Accuracy", value: "95%", detail: "PyTorch & TensorFlow" },
  { label: "KS-Test Detector F1", value: "100%", detail: "9.45M+ Packet Stress Test" },
  { label: "Latency & FP Cut", value: "40%", detail: "ML Inference & SIEM Tuning" },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Cybersecurity Intern",
    organization: "CFSS Global Cybersecurity Internship Program",
    period: "Feb 2026 – May 2026",
    bullets: [
      "Architected and deployed a suite of six high-fidelity security simulation toolkits addressing multi-domain enterprise threats.",
      "Transitioned theoretical security frameworks into API-driven solutions pairing deep network packet analysis with executive risk visualization.",
      "Built temporal anomaly detection cutting false positives by 40%, backed by real-time system execution and forensic evidence.",
      "Authored 6 long-form LaTeX technical audit reports covering forensic methodologies, CVSS 3.1 scoring, and actionable remediation.",
    ],
    technologies: ["Python", "VAPT", "Digital Forensics", "OSINT", "SIEM/SOC", "MITRE ATT&CK", "Cloud Security"],
  },
  {
    role: "Ethical Hacking & Penetration Testing Intern",
    organization: "C-DAC (Centre for Development of Advanced Computing)",
    location: "Noida, India",
    period: "Nov 2024 – Dec 2024",
    bullets: [
      "Conducted comprehensive penetration tests on web applications and enterprise network infrastructure, identifying 50+ vulnerabilities including SQLi, XSS, and CSRF.",
      "Performed vulnerability discovery and manual exploitation verification using Metasploit, Nmap, and Burp Suite.",
      "Executed deep packet analysis and live network traffic monitoring with Wireshark, Elasticsearch, and Argus.",
    ],
    technologies: ["Ethical Hacking", "Metasploit", "Nmap", "Burp Suite", "Wireshark", "Argus", "Elasticsearch", "Kali Linux"],
  },
  {
    role: "AI/ML Intern",
    organization: "Scaledge Technology",
    period: "Feb 2023 – Oct 2023",
    bullets: [
      "Developed production computer vision models achieving 95% accuracy in landmark detection using PyTorch and TensorFlow.",
      "Implemented real-time DeepSORT object tracking processing 30+ FPS video streams and telemetry pipelines.",
      "Deployed 3 production-ready ML services on AWS EC2 with Kubernetes serving 1,000+ concurrent users while cutting inference latency by 40%.",
    ],
    technologies: ["PyTorch", "TensorFlow", "DeepSORT", "Computer Vision", "AWS EC2", "Kubernetes", "Linux"],
  },
  {
    role: "AI/ML Intern",
    organization: "InfoLabz",
    period: "Mar 2022 – Apr 2022",
    bullets: [
      "Implemented classification algorithms achieving 88% accuracy on real-world high-dimensional benchmark datasets.",
      "Built end-to-end preprocessing, feature engineering, and cross-validation pipelines using NumPy, Pandas, and Scikit-learn.",
    ],
    technologies: ["Python", "NumPy", "Pandas", "Matplotlib", "PyTorch", "Scikit-learn"],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "M.Tech in Computer Science and Engineering (CSE)",
    institution: "Indraprastha Institute of Information Technology, Delhi (IIIT Delhi)",
    period: "2024 – 2026",
    coursework:
      "Machine Learning, Cryptography, Network & System Security, Usable Security & Privacy, Networks for AI/ML Systems, Distributed Systems Security",
  },
  {
    degree: "B.E. in Computer Science and Engineering (CSE)",
    institution: "Madhuben and Bhanubhai Patel Institute of Technology, Anand, Gujarat",
    period: "2019 – 2023",
    score: "CGPA: 8.2",
    coursework:
      "Information Security, Cybersecurity, Digital Forensics, AI & ML, Information Retrieval, Computer Networks, Data Mining, System Software",
  },
  {
    degree: "CBSE Higher Secondary Certificate (HSC)",
    institution: "Jawahar Navodaya Vidyalaya, Bhavnagar",
    period: "2018 – 2019",
    score: "69.2%",
  },
  {
    degree: "CBSE Secondary School Certificate (SSC)",
    institution: "Jawahar Navodaya Vidyalaya, Bhavnagar",
    period: "2016 – 2017",
    score: "CGPA: 8.0",
  },
];

export const PUBLICATIONS: PublicationItem[] = [
  {
    venue: "ARES Conference",
    title: "Detecting Pool-Based Cryptocurrency Mining under Anonymity Preserving Tool",
    note: "Authored and passed peer-reviewed conference paper combining non-parametric network flow analysis and deep learning traffic classification.",
  },
];

export const ACHIEVEMENT_HIGHLIGHTS = [
  {
    title: "CFSS Security Suite",
    metric: "6 Toolkits",
    period: "Feb–May 2026",
    description:
      "Built six simulation toolkits spanning OSINT, VAPT reporting, SIEM anomaly detection, digital forensics, and SOC orchestration with 6 LaTeX audit reports.",
  },
  {
    title: "ARES Conference Paper",
    metric: "Accepted",
    period: "M.Tech Thesis",
    description:
      "Passed research paper on detecting pool-based cryptocurrency mining under anonymity-preserving tools using streaming KS-Test and ML flow classifiers.",
  },
  {
    title: "Production AI & Security",
    metric: "1,000+ Users",
    period: "Industry Internships",
    description:
      "Shipped 95%-accuracy landmark models on AWS EC2/Kubernetes (40% lower latency) and documented 50+ vulnerabilities during C-DAC Noida assessments.",
  },
];

export const ACHIEVEMENT_TIMELINE = [
  {
    date: "Feb–May 2026",
    title: "CFSS Global Cybersecurity Internship",
    description:
      "Architected six production-ready security toolkits—Operation Dark-Trace, VAPT Report Card Engine, 360° Audit Simulator, AI SIEM Engine, Evidence Carver, and SOC Mastery.",
    tags: ["SIEM/SOC", "CVSS 3.1", "Forensics"],
  },
  {
    date: "2025–2026",
    title: "Hidden Shadow SOC, EncryptedTraffic NDR & AURA",
    description:
      "Shipped multi-tenant SOC/NDR platforms with eBPF/libpcap kernel telemetry, JA3/JA4 TLS fingerprinting, PQC auditing, and local-first multi-agent AI assistants.",
    tags: ["eBPF", "PyTorch", "Next.js 16"],
  },
  {
    date: "Nov–Dec 2024",
    title: "Ethical Hacking & VAPT Internship — C-DAC Noida",
    description:
      "Identified and reported 50+ web and network vulnerabilities (SQLi, XSS, CSRF) using Metasploit, Nmap, Burp Suite, Wireshark, Elasticsearch, and Argus.",
    tags: ["VAPT", "50+ Findings", "Wireshark"],
  },
  {
    date: "Feb–Oct 2023",
    title: "AI/ML Internship — Scaledge Technology",
    description:
      "Delivered 3 production ML services with 95% landmark accuracy, 30+ FPS DeepSORT tracking, and 40% lower inference latency on AWS EC2/Kubernetes.",
    tags: ["PyTorch", "AWS EC2", "Kubernetes"],
  },
];

export const GITHUB_STATS = {
  publicRepos: 37,
  totalForks: 2,
  createdYear: "2023",
  lastUpdated: "Dec 2026",
  profileUrl: "https://github.com/BHARGAV15008",
};

export const projects: Project[] = [
  {
    id: "aura",
    title: "AURA",
    subtitle: "Autonomous Universal Reasoning Assistant",
    description:
      "Local-first personal AI assistant with streaming SSE chat, BM25-lite RAG with citations, 252 permissioned tools, and a 50-agent Cyber/AI-ML swarm.",
    architectureNote:
      "Next.js 16 + React 19 + TypeScript backed by SQLite (node:sqlite, 37 tables), server-side voiceprint + MediaPipe face liveness biometric unlock, 39 hand gestures for Sway IPC/xdotool desktop control, and a 3D System Universe canvas.",
    category: "ai-ml",
    technologies: ["Next.js 16", "React 19", "TypeScript", "SQLite", "MediaPipe", "Electron 28", "Vitest", "Docker"],
    githubUrl: "https://github.com/BHARGAV15008/AURA-A-Personal-Assistant",
    featured: true,
    year: "2025–2026",
    period: "2025 – Dec 2026",
    highlights: ["140 passing Vitest tests (28 files)", "40/40 benchmark scenarios", "MIT-licensed · 252 permissioned tools"],
  },
  {
    id: "hidden-shadow-soc",
    title: "Hidden Shadow SOC Enterprise Platform",
    subtitle: "Hybrid Cloud Web & Native Desktop Network Intelligence",
    description:
      "Multi-tenant SOC/NOC platform pairing a Next.js 16 + Cytoscape.js web console and unified FastAPI gateway with a Tauri v2 + Python 3 desktop collector agent.",
    architectureNote:
      "Uses Lamport-clock + LWW two-way WebSocket sync, eBPF/ETW/libpcap kernel telemetry, L2–L7 deep forensic scanning, and a hard-blocked Zero-Server-Scan IP denylist with RBAC.",
    category: "security",
    technologies: ["Next.js 16", "FastAPI", "Tauri v2", "Python", "TypeScript", "Cytoscape.js", "eBPF/libpcap", "Kubernetes"],
    githubUrl: "https://github.com/BHARGAV15008",
    featured: true,
    year: "2025–2026",
    period: "2025 – 2026",
    highlights: ["398 passing tests (1,708 assertions)", "SHA-256 hash-chained audit logs", "13 operational dashboard views"],
  },
  {
    id: "encrypted-traffic-ndr",
    title: "EncryptedTraffic NDR (P22 IDS)",
    subtitle: "Enterprise Network Detection & Response Console",
    description:
      "Deep learning encrypted traffic IDS combining invariance-driven features, a Hybrid CNN-BiLSTM-Attention PyTorch model, 2-stage wire-speed triage, and SHAP explainability.",
    architectureNote:
      "Structured across 7 pipeline stages (data, invariance features, hybrid CNN-LSTM models, evaluation, deployment) with JA3/JA3S/JA4 TLS fingerprinting, PQC/HNDL auditing, Shadow AI exfiltration detection, and CEF/LEEF/Syslog SIEM exporters.",
    category: "networking",
    technologies: ["Python", "PyTorch", "ONNX Runtime", "FastAPI", "Kafka", "Redis", "React", "Scapy", "JA4"],
    githubUrl: "https://github.com/BHARGAV15008/IDS-for-Encrypted-Traffic-with-ML-Encrypted-IDS-",
    featured: true,
    year: "2025–2026",
    period: "Jun 2025 – Feb 2026",
    highlights: ["Adversarial robustness target ≥90%", "2-pane Wireshark Hex/Protocol dissector", "Autonomous SOAR + PCAP ring-buffer slicing"],
  },
  {
    id: "netspectre",
    title: "NetSpectre",
    subtitle: "Real-Time Network Traffic Analyzer & Forensics",
    description:
      "High-throughput packet capture, socket-to-process fusion, and in-browser forensics analyzer backed by 16 MB rolling PCAP chunks and SQLite WAL + FTS5 indexing.",
    architectureNote:
      "FastAPI + Scapy (AF_PACKET) + psutil fusion feeding Community ID v1, JA4/JA4S/JA4-Q/HASSH fingerprinting, NetFlow v5/IPFIX/sFlow collectors, YARA quarantine, and C2 entropy detection.",
    category: "networking",
    technologies: ["Python", "FastAPI", "Scapy", "NumPy", "SciPy", "SQLite FTS5", "Next.js 16", "React 19", "YARA"],
    githubUrl: "https://github.com/BHARGAV15008",
    featured: true,
    year: "2025–2026",
    period: "2025 – 2026",
    highlights: ["60fps virtualized flow explorer", "Recharts timelines & CyberChef decoder", "Argus RTT/jitter metrics"],
  },
  {
    id: "dhiyami",
    title: "Dhiyami",
    subtitle: "Personal AI Platform & Multi-Agent Operations Studio",
    description:
      "Local-first personal AI platform featuring multi-engine inference, tool-using agents, voice HUD, MediaPipe gesture control, desktop automation, and a built-in LLM evaluation lab with budget caps.",
    architectureNote:
      "Built on Python 3.11–3.13, Rust 1.89, Tauri 2, Next.js 16, React 19, TypeScript, and SQLite with Apache 2.0 licensing, scrypt passcodes, RFC 6238 TOTP 2FA, and circuit breakers.",
    category: "ai-ml",
    technologies: ["Python", "Rust 1.89", "Tauri 2", "Next.js 16", "React 19", "TypeScript", "SQLite", "MediaPipe"],
    githubUrl: "https://github.com/BHARGAV15008/Dhiyami-A-Personal-Assisstant",
    featured: false,
    year: "2025–2026",
    period: "2025 – Dec 2026",
    highlights: ["Apache 2.0 · 91+ permissioned tools", "Voice + face liveness biometric sessions", "118 tests & LLM budget-capped eval lab"],
  },
  {
    id: "adaptive-object-detector",
    title: "Adaptive Object Detector v2.0",
    subtitle: "Real-Time Multi-Model Detection & Active Learning Platform",
    description:
      "FastAPI-powered real-time computer vision platform supporting YOLOv8/v9, RT-DETR, model ensembling, dynamic model switching, multi-object tracking, pose estimation, and active learning.",
    architectureNote:
      "Combines multi-model inference pipelines with auto-annotation, continuous learning loops, semantic segmentation, optional depth estimation, and live analytics dashboards.",
    category: "ai-ml",
    technologies: ["Python 3.11+", "FastAPI", "YOLOv8/v9", "RT-DETR", "OpenCV", "Deep Learning"],
    githubUrl: "https://github.com/BHARGAV15008/Adaptive-Object-Detector",
    featured: false,
    year: "2025",
    period: "Aug 2025",
    highlights: ["Dynamic YOLOv8/v9 & RT-DETR switching", "Tracking, pose & semantic segmentation", "AI-assisted auto-annotation & active learning"],
  },
  {
    id: "finautojobs",
    title: "FinAutoJobs",
    subtitle: "Full-Stack Job Board, Resume Builder & Career Portal",
    description:
      "Modern full-stack job board platform with JWT authentication, advanced filtered search, application tracking, integrated resume builder, file uploads, and interview prep resources.",
    architectureNote:
      "React + Tailwind CSS + SASS frontend deployed on Vercel, powered by an Express.js + SQLite REST API with password hashing, rate limiting, and CORS controls.",
    category: "systems",
    technologies: ["React", "Tailwind CSS", "SASS", "Express.js", "SQLite", "JWT Auth"],
    githubUrl: "https://github.com/BHARGAV15008/FinAutojobs-A-Job-Portal",
    demoUrl: "https://fin-autojobs-a-job-portal.vercel.app",
    featured: false,
    year: "2026",
    period: "Mar 2026",
    highlights: ["Live Vercel deployment", "JWT auth, rate limiting & resume uploads", "Built-in resume builder & interview prep"],
  },
  {
    id: "cryptography-resource-manager",
    title: "Cryptography Resource Manager",
    subtitle: "Full-Stack Cryptography Study & Lecture Hub",
    description:
      "Web application for organizing cryptography course lectures, schedules, and study resources with a structured client/server architecture and SQL seed dataset.",
    architectureNote:
      "JavaScript full-stack layout pairing a Material UI (MUI) React client and date-fns scheduling utilities with a Node.js server and SQL lecture ingestion script.",
    category: "security",
    technologies: ["JavaScript", "React", "MUI", "Node.js", "SQL"],
    githubUrl: "https://github.com/BHARGAV15008/Cryptography-Resource-Manager",
    forks: 2,
    featured: false,
    year: "2025",
    period: "May 2025",
    highlights: ["2 community forks on GitHub", "Structured SQL lecture seeding", "Client/server modular architecture"],
  },
  {
    id: "secureconnect",
    title: "SecureConnect",
    subtitle: "Enterprise Zero-Trust Vault & Collaboration Platform",
    description:
      "Cross-platform Zero-Trust vault offering E2EE password management, developer secrets, encrypted file drive, and an infinite zoomable study whiteboard (M.Tech Project).",
    architectureNote:
      "Client-side PBKDF2-HMAC-SHA256 (210k iterations) and AES-256-GCM + HMAC-SHA256 via @noble/ciphers ensure the backend stores only ciphertexts, paired with an MV3 extension and sc-cli.",
    category: "security",
    technologies: ["React Native", "TypeScript", "AES-256-GCM", "PBKDF2", "TOTP MFA", "Node.js", "Express.js", "Extension MV3"],
    githubUrl: "https://github.com/BHARGAV15008",
    featured: false,
    year: "2024–2026",
    period: "Jul 2024 – 2026",
    highlights: ["Zero-knowledge backend architecture", "Anti-phishing homograph MV3 extension", "SHA-256 hash-chained audit logs"],
  },
  {
    id: "crypto-traffic-classifier",
    title: "Cryptocurrency & Network Traffic Flow Classification",
    subtitle: "Memory-Safe Hierarchical ML Pipeline (Thesis Work)",
    description:
      "Chunked float32 streaming ML pipeline processing 25+ GB of imbalanced network flow logs (~2,076:1 ratio) within a 12 GB RAM budget using 40 bidirectional/rate/ratio features.",
    architectureNote:
      "Combines cost-sensitive XGBoost + Random Forest ensembling for binary detection alongside a Two-Stage Hierarchical 11-class classifier and 35-feature Zero-Knowledge model.",
    category: "data-science",
    technologies: ["Python", "XGBoost", "Scikit-learn", "Pandas", "NumPy", "Joblib", "Network Flow Analysis"],
    githubUrl: "https://github.com/BHARGAV15008/Flow-Pattern-and-Cryptocurrency-Flow-Classification-in-Network-Traffics",
    featured: false,
    year: "2025–2026",
    period: "Jan 2025 – Jun 2026",
    highlights: ["97.13% F1 / 100.00% ROC-AUC (799,866 flows)", "88.02% Macro F1 / 99.97% Acc (11-class)", "98.80% ROC-AUC on unseen crypto classes"],
  },
  {
    id: "mining-detection-ks",
    title: "Mining Detection From Network (KS-Test & cKDTree)",
    subtitle: "Non-Parametric PCAP & Flow Cryptojacking Detector (Thesis Work)",
    description:
      "Streaming tshark capture and nearest-pool dual-feature Kolmogorov–Smirnov detector scaling to 9.45M+ packets without OOM, cutting mixed HTTPS/QUIC false positives by 85%+.",
    architectureNote:
      "Repository includes Python detectors, PCAP test captures, and CJSniffer reference literature; paired with a log-space cKDTree (k=5) classifier over 20 duration-invariant flow features.",
    category: "data-science",
    technologies: ["Python", "SciPy", "NumPy", "tshark", "PyShark", "Network Forensics", "Statistical Modeling"],
    githubUrl: "https://github.com/BHARGAV15008/Mining-Detection-From-Network",
    featured: false,
    year: "2025–2026",
    period: "Jan 2025 – Jun 2026",
    highlights: ["100.00% Accuracy & 1.0000 ROC-AUC benchmark", "99.97% specificity on multi-capture stress tests", "Backed by accepted ARES Conference paper"],
  },
  {
    id: "operation-dark-trace",
    title: "Operation Dark-Trace",
    subtitle: "Graph-Based Threat Actor Profiling Platform",
    description:
      "OSINT correlation platform using graph-based link analysis to trace digital footprints across the Surface and Dark Web and synthesize attribution profiles.",
    architectureNote:
      "Automated scrapers ingest threat intelligence feeds and cross-reference PGP keys, developer aliases, and cryptographic signatures.",
    category: "security",
    technologies: ["Python", "Threat Intelligence", "OSINT", "Cryptography", "Graph Analysis"],
    githubUrl: "https://github.com/BHARGAV15008/Cyber-Security-Internship",
    featured: false,
    year: "2026",
    period: "Feb 2026 – May 2026",
    highlights: ["Multi-source PGP & alias correlation", "Automated threat feed ingestion", "CFSS internship security toolkit"],
  },
  {
    id: "vapt-report-engine",
    title: "End-to-End VAPT Report Card Engine",
    subtitle: "Penetration Testing & Risk Analytics Pipeline",
    description:
      "Automated VAPT pipeline ingesting live Nmap XML scans, correlating CVEs, calculating CVSS 3.1 risk heatmaps, and generating prioritized markdown and graphical reports.",
    architectureNote:
      "Feeds SIEM dashboards with automated alerting rules to track vulnerability remediation lifecycles across enterprise assets.",
    category: "security",
    technologies: ["Python", "Nmap", "CVSS 3.1 Scoring", "Penetration Testing", "Markdown Generation"],
    githubUrl: "https://github.com/BHARGAV15008/Cyber-Security-Internship",
    featured: false,
    year: "2026",
    period: "Feb 2026 – May 2026",
    highlights: ["Live Nmap XML ingestion", "Automated CVE & CVSS 3.1 heatmaps", "SIEM lifecycle alerting integration"],
  },
  {
    id: "corporate-risk-audit",
    title: "360° Corporate Risk & Security Audit Simulator",
    subtitle: "Multi-Domain OSINT, Cloud IAM & Blockchain Audit Engine",
    description:
      "Automated framework for assessing corporate vulnerabilities, compliance, physical/digital security risks, cloud IAM policies, exposed S3 buckets, and smart contract reentrancy.",
    architectureNote:
      "Custom Python validation modules feed a unified executive risk posture dashboard and export remediation reports for critical CVEs.",
    category: "security",
    technologies: ["Python", "OSINT", "Cloud Security (IAM)", "Blockchain Analysis", "Vulnerability Assessment"],
    githubUrl: "https://github.com/BHARGAV15008/360-Corporate-Risk-Security-Audit",
    featured: false,
    year: "2026",
    period: "Feb 2026 – May 2026",
    highlights: ["Smart contract reentrancy detection", "PII-exposed S3 bucket checks", "Executive 360° posture dashboard"],
  },
  {
    id: "ai-siem-engine",
    title: "AI-Powered Security Intelligence Engine",
    subtitle: "Real-Time SIEM Anomaly Detection System",
    description:
      "Temporal anomaly detection engine using geometric scoring heuristics and statistical baselining to identify low-and-slow brute-force attacks in high-volume SIEM logs.",
    architectureNote:
      "REST API feeds a live threat timeline dashboard charting anomaly confidence intervals and spike distributions.",
    category: "ai-ml",
    technologies: ["Python", "Machine Learning", "SIEM/SOC", "Statistical Modeling", "Log Analysis", "REST APIs"],
    githubUrl: "https://github.com/BHARGAV15008/Cyber-Security-Internship",
    featured: false,
    year: "2026",
    period: "Feb 2026 – May 2026",
    highlights: ["40% reduction in false positive alerts", "Geometric low-and-slow brute-force scoring", "Live anomaly timeline visualization"],
  },
  {
    id: "evidence-carver",
    title: "The Evidence Carver: Digital Forensics Suite",
    subtitle: "Disk Analysis & Artifact Recovery Tool",
    description:
      "Signature-based file carving engine recovering deleted artifacts from raw unallocated disk space, paired with Shannon entropy hidden-volume detection.",
    architectureNote:
      "Includes automated Chain of Custody logging and modular log parsing to reconstruct fragmented system timelines and obfuscated payloads.",
    category: "systems",
    technologies: ["Python", "Digital Forensics", "Cryptography", "Shannon Entropy Analysis"],
    githubUrl: "https://github.com/BHARGAV15008/Cyber-Security-Internship",
    featured: false,
    year: "2026",
    period: "Feb 2026 – May 2026",
    highlights: ["Automated Chain of Custody logs", "Shannon entropy volume detection", "Fragmented timeline reconstruction"],
  },
  {
    id: "soc-operations-mastery",
    title: "SOC Operations & Threat Detection Mastery",
    subtitle: "Automated Response Orchestration Simulation",
    description:
      "SOC simulation environment mapped to MITRE ATT&CK with Sigma-style correlation logic driving automated incident response playbooks for ransomware containment.",
    architectureNote:
      "Combines dynamic malware analysis and intrusion sensors inspecting simulated memory dumps for APT lateral movement.",
    category: "networking",
    technologies: ["Python", "Network Security", "MITRE ATT&CK", "Threat Modeling", "Playbook Automation"],
    githubUrl: "https://github.com/BHARGAV15008/Cyber-Security-Internship",
    featured: false,
    year: "2026",
    period: "Feb 2026 – May 2026",
    highlights: ["Sigma-style correlation rules", "Automated ransomware playbooks", "APT lateral movement telemetry"],
  },
  {
    id: "security-items",
    title: "Security Items Toolkit",
    subtitle: "Wi-Fi Diagnostics & Auth Testing Utilities",
    description:
      "Collection of Python security testing scripts and reference wordlists organized into wireless network utilities (Wifi_Tool) and authentication robustness testing labs.",
    architectureNote:
      "Modular command-line utility suite for authorized lab testing, credential-hygiene verification, and wireless signal analysis.",
    category: "security",
    technologies: ["Python", "Wireless Security", "Lab Testing", "CLI Tooling"],
    githubUrl: "https://github.com/BHARGAV15008/Security-Items",
    featured: false,
    year: "2025",
    period: "May 2025",
    highlights: ["Wifi_Tool wireless diagnostics", "Auth testing & lab datasets", "Lightweight Python scripts"],
  },
  {
    id: "gcp-microservices-analysis",
    title: "GCP E-Commerce Microservices Analysis",
    subtitle: "Cloud-Native Microservice Architecture & Docker Setup",
    description:
      "Deployment and analysis workspace for Google Cloud's multi-service e-commerce demo using Go microservices, Docker Compose orchestration, and automated setup scripts.",
    architectureNote:
      "Includes containerized service topologies, custom docker-compose configurations, and setup scripts for local and Google Cloud performance analysis.",
    category: "systems",
    technologies: ["Go", "Docker Compose", "Google Cloud", "Microservices", "Shell"],
    githubUrl: "https://github.com/BHARGAV15008/Google-cloud-microservice-demo-for-e-commerce-Analysis",
    featured: false,
    year: "2025",
    period: "May 2025",
    highlights: ["Multi-service Go architecture", "Docker Compose local & cloud setup", "Service latency & topology study"],
  },
  {
    id: "astronomical-event-simulator",
    title: "Astronomical Event Simulator",
    subtitle: "Orbital Mechanics & 3D Solar System Simulation",
    description:
      "Python simulation tool modeling celestial body trajectories, solar and lunar eclipses, planetary conjunctions, and oppositions with interactive 3D solar system visualization.",
    architectureNote:
      "Built on Python 3.8+, NumPy, and Astropy with support for custom celestial objects and time-based event forecasting.",
    category: "data-science",
    technologies: ["Python", "NumPy", "Astropy", "Jupyter Notebook", "3D Visualization"],
    githubUrl: "https://github.com/BHARGAV15008/Astronomical-Event-Simulation",
    featured: false,
    year: "2024–2025",
    period: "Aug 2024 – Aug 2025",
    highlights: ["Eclipse & conjunction predictions", "Interactive 3D solar system view", "Astropy ephemeris integration"],
  },
  {
    id: "google-landmark-detection",
    title: "Google Landmark Detection System",
    subtitle: "High-Accuracy Computer Vision Platform",
    description:
      "Landmark recognition platform achieving 95% accuracy by combining reverse image search, SIFT/ORB feature matching, and CNN-based deep classification.",
    architectureNote:
      "Containerized inference backend deployed on AWS EC2 with Kubernetes autoscaling and integrated Google Photos/Maps API metadata.",
    category: "ai-ml",
    technologies: ["Python", "PyTorch", "OpenCV", "Deep Learning", "Streamlit", "AWS EC2", "Kubernetes"],
    githubUrl: "https://github.com/BHARGAV15008/Google-Landmark-Detection",
    featured: false,
    year: "2023",
    period: "Feb 2023 – Apr 2023",
    highlights: ["95% landmark recognition accuracy", "3 detection paradigms combined", "Deployed on AWS EC2 + Kubernetes"],
  },
  {
    id: "object-annotation-tool",
    title: "Real-Time Object Annotation Tool",
    subtitle: "Production ML Pipeline & DeepSORT Video Tracking",
    description:
      "Production-grade automated annotation pipeline processing 500+ hours of video with DeepSORT multi-object tracking and structured JSON/Excel export.",
    architectureNote:
      "Frame-by-frame analysis pipeline with exception recovery that reduced manual dataset bounding-box annotation time by 70%.",
    category: "ai-ml",
    technologies: ["PyTorch", "TensorFlow", "DeepSORT", "OpenCV", "Streamlit", "Librosa"],
    githubUrl: "https://github.com/BHARGAV15008/Annotation_tool",
    featured: false,
    year: "2023",
    period: "Jul 2023 – Oct 2023",
    highlights: ["70% faster dataset labeling", "500+ hours of video processed", "Temporal JSON/Excel exports"],
  },
  {
    id: "virtual-mouse-keyboard",
    title: "Virtual Mouse & Keyboard Controller",
    subtitle: "HCI Computer Vision & Eye-Tracking System",
    description:
      "Touchless human-computer interaction controller combining MediaPipe hand gestures (92% accuracy) and eye-tracking cursor navigation under 15ms latency.",
    architectureNote:
      "Built for accessibility, VR/AR prototyping, and hands-free desktop control using lightweight custom classification models.",
    category: "systems",
    technologies: ["Python", "MediaPipe", "OpenCV", "Machine Learning", "HCI"],
    githubUrl: "https://github.com/BHARGAV15008/Game-Development-using-Computer-vision",
    featured: false,
    year: "2022",
    period: "Apr 2022 – May 2022",
    highlights: ["92% gesture recognition accuracy", "Sub-15ms cursor latency", "Accessibility-focused design"],
  },
  {
    id: "crime-reporting-platform",
    title: "Interactive Crime Reporting Platform",
    subtitle: "Full-Stack Spatio-Temporal Mapping & ML Analytics",
    description:
      "Hackathon-recognized real-time crime reporting web app combining interactive geolocation mapping, incident tracking, and predictive hotspot analysis.",
    architectureNote:
      "ReactJS + Node.js + MongoDB backend paired with Python ML models forecasting spatio-temporal incident likelihood.",
    category: "data-science",
    technologies: ["ReactJS", "Node.js", "Python", "Machine Learning", "MongoDB", "REST APIs"],
    githubUrl: "https://github.com/BHARGAV15008",
    featured: false,
    year: "2024",
    period: "Jun 2024",
    highlights: ["Hackathon recognition award", "Sub-second geolocation mapping", "Predictive hotspot modeling"],
  },
];

export const GITHUB_ARCHIVE: ArchiveRepo[] = [
  {
    name: "Portfolio",
    url: "https://github.com/BHARGAV15008/Portfolio",
    language: "TypeScript",
    summary: "Source repository for this cybersecurity, networking, and AI/ML portfolio.",
  },
  {
    name: "MTech-IIITD-2024",
    url: "https://github.com/BHARGAV15008/MTech-IIITD-2024",
    language: "Jupyter",
    summary: "IIIT Delhi M.Tech CSE refresher modules, semester labs, and course projects.",
  },
  {
    name: "Enhancing DeCrypto (Periodic Miners)",
    url: "https://github.com/BHARGAV15008/Research-Paper-Analysing-Enhancing-DeCrypto-Finding-Cryptocurrency-Miners-based-on-Periodic-Behavior",
    summary: "Literature review repository analyzing periodic-behavior cryptominer detection.",
  },
  {
    name: "DeCrypto on ISP Networks",
    url: "https://github.com/BHARGAV15008/Research-Paper-Analysing-DeCrypto-Finding-Cryptocurrency-Miners-on-ISP-Networks",
    summary: "Paper analysis on detecting pool-based cryptocurrency miners at ISP scale.",
  },
  {
    name: "CJSniffer Analysis",
    url: "https://github.com/BHARGAV15008/Research-Paper-Analysing-CJSniffer-for-CryptoJacking-Detection",
    summary: "Cryptojacking detection research notes examining the CJSniffer approach.",
  },
  {
    name: "Object-Detection-And-Rendering",
    url: "https://github.com/BHARGAV15008/Object-Detection-And-Rendering",
    language: "Jupyter",
    summary: "Computer vision notebooks pairing object detection with visual rendering.",
  },
  {
    name: "Competitive-Programming",
    url: "https://github.com/BHARGAV15008/Competitive-Programming",
    language: "C++",
    summary: "LeetCode and Codeforces algorithmic problem-solving practice in C++.",
  },
  {
    name: "Data_Structures_And_Algorithms",
    url: "https://github.com/BHARGAV15008/Data_Structures_And_Algorithms",
    language: "C",
    summary: "Core data structures and algorithm implementations written in C.",
  },
  {
    name: "Dictionary-Web",
    url: "https://github.com/BHARGAV15008/Dictionary-Web",
    language: "JavaScript",
    summary: "Interactive web dictionary app built for the Frontend Mentor challenge.",
  },
  {
    name: "Resume-Format",
    url: "https://github.com/BHARGAV15008/Resume-Format",
    language: "HTML",
    summary: "Customizable HTML/CSS/JS two-page resume template in IIIT Delhi format.",
  },
  {
    name: "Python & ML Training",
    url: "https://github.com/BHARGAV15008/Python-Training",
    language: "Jupyter",
    summary: "Foundational Python, OOP, data analysis, and machine learning training notebooks.",
  },
  {
    name: "OOPD Assignments (C++)",
    url: "https://github.com/BHARGAV15008/OOPD_Assignment_4",
    language: "C++",
    summary: "Object-oriented programming and design coursework implementations.",
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: "htb-unified-walkthrough",
    title: "UniFi Network Controller Exploitation & Defense",
    excerpt:
      "Walking through JNDI injection discovery, privilege escalation via MongoDB misconfiguration, and hardening controls for network controllers.",
    content: `Network management controllers hold sweeping trust across enterprise switching and wireless fleets. During authorized lab assessments against legacy UniFi Controller releases, the most reliable path to compromise combined unauthenticated injection at the login endpoint with permissive local database bindings.

1. Enumeration & Attack Surface
Service discovery revealed HTTPS management on port 8443 alongside an internal MongoDB instance bound locally on port 27117. Inspecting the login flow showed the "remember" JSON parameter passed directly into structured backend logging before authentication completed.

2. Controlled Validation & Triage
Instead of executing invasive payloads, defensive assessments validate lookup egress against a monitored listener using strictly scoped canary tokens. Once confirmed, defenders immediately correlate outbound LDAP/DNS requests with the controller process PID.

3. Hardening Recommendations
Upgrade controller packages to patched releases, remove vulnerable JNDI lookup behavior from logging libraries, enforce strict egress firewall policies on management VLANs, and bind internal database sockets strictly to authenticated loopback interfaces.`,
    category: "Network Security",
    readTime: 9,
    publishedAt: "Dec 15, 2024",
    imageUrl: "/src/assets/images/blog_network_defense_1798475616810.jpg",
    codeSnippet: {
      language: "yaml",
      label: "Sigma detection rule for outbound lookup egress",
      code: `title: Suspicious Management Controller Egress
status: stable
logsource:
  category: network_connection
detection:
  selection:
    DestinationPort:
      - 389
      - 636
      - 1389
    Image|endswith: '/java'
  condition: selection
level: high`,
    },
    keyTakeaways: [
      "Audit logging dependencies across internal management appliances.",
      "Block arbitrary outbound LDAP/RMI egress from server VLANs.",
      "Verify database listeners enforce authentication even on localhost.",
    ],
  },
  {
    id: "ai-powered-ids",
    title: "Enterprise AI-Powered SIEM Architecture",
    excerpt:
      "Designing a scalable security analytics pipeline combining deterministic Sigma rules with transformer-based anomaly scoring.",
    content: `Traditional SIEM deployments drown SOC analysts in brittle static alert storms. Pairing deterministic rule engines with lightweight sequence models keeps precision high while surfacing novel lateral movement patterns that static thresholds miss.

1. Normalization & Feature Pipeline
Raw endpoint, DNS, and authentication logs should be mapped into a unified schema (ECS or OCSF) before reaching any ML stage. High-cardinality fields such as ephemeral ports and random GUIDs are bucketed or hashed to preserve temporal context without bloating vocabularies.

2. Hybrid Alert Routing
Route well-understood signatures (credential dumping, disabled audit logs, known C2 indicators) through deterministic Sigma rules for instant high-confidence triage. Feed residual low-severity events into an autoencoder or transformer scorer trained on 30-day rolling host baselines.

3. Human-in-the-Loop Feedback
Every analyst disposition—true positive, benign maintenance, or noisy rule—writes directly back to the training store. Without closed feedback loops, concept drift from normal software rollouts erodes model trust within weeks.`,
    category: "AI/ML",
    readTime: 12,
    publishedAt: "Dec 10, 2024",
    imageUrl: "/src/assets/images/blog_ai_security_1798475616136.jpg",
    codeSnippet: {
      language: "python",
      label: "Sliding window anomaly score aggregator",
      code: `def score_entity_window(events, baseline_p95):
    rare_ports = len({e["dst_port"] for e in events if e.get("rare_port")})
    failed_auth = sum(1 for e in events if e.get("outcome") == "failure")
    raw_score = (rare_ports * 12.5) + (failed_auth * 4.0)
    normalized = min(100.0, (raw_score / max(baseline_p95, 1.0)) * 50.0)
    return round(normalized, 1)`,
    },
    keyTakeaways: [
      "Normalize telemetry into ECS/OCSF before feature extraction.",
      "Combine deterministic rules with ML rather than replacing them.",
      "Instrument analyst feedback loops to counter baseline drift.",
    ],
  },
  {
    id: "malware-analysis-deep-dive",
    title: "Static Malware Triage: Entropy, Signatures & Strings",
    excerpt:
      "A structured playbook for rapid static binary triage before spinning up dynamic sandboxes or full disassembly.",
    content: `Before committing hours to interactive debugging in Ghidra or x64dbg, a fast static triage pass reveals whether a sample is packed, what OS APIs it targets, and which network indicators deserve immediate blocking.

1. Cryptographic Identity & File Magic
Always compute SHA-256 first so every note, YARA rule, and ticket references the immutable digest. Check magic bytes rather than trusting file extensions—droppers routinely disguise PE or ELF executables behind document extensions.

2. Section Entropy Signals
Plaintext scripts and uncompressed code typically hover between 4.0 and 6.2 bits per byte. Sustained Shannon entropy above 7.2 strongly suggests encryption, compression, or custom packing intended to evade signature scanners.

3. String & API Pattern Extraction
Extract ASCII and UTF-16LE strings to flag encoded PowerShell invocations, dynamic download cradles, registry persistence keys, and embedded IP literals. Cross-reference findings against clean YARA rules so detection teams gain actionable coverage right away.`,
    category: "Malware Analysis",
    readTime: 11,
    publishedAt: "Nov 28, 2024",
    imageUrl: "/src/assets/images/blog_malware_analysis_1798475617914.jpg",
    codeSnippet: {
      language: "text",
      label: "Compact YARA triage rule example",
      code: `rule Suspicious_Encoded_PowerShell {
  meta:
    author = "Bhargav Jani"
    severity = "high"
  strings:
    $enc = /-enc(odedcommand)?\\s+[A-Za-z0-9+\\/=]{20,}/i
    $iex = "Invoke-Expression" nocase
  condition:
    $enc or $iex
}`,
    },
    keyTakeaways: [
      "Trust magic bytes over file extensions during initial intake.",
      "Use Shannon entropy > 7.2 as a fast packing heuristic.",
      "Translate verified findings into shareable YARA rules.",
    ],
  },
  {
    id: "container-security",
    title: "Kubernetes Security: Container Hardening Blueprint",
    excerpt:
      "Preventing container breakouts and lateral movement using seccomp profiles, read-only root filesystems, and RBAC least privilege.",
    content: `Containers share the host Linux kernel, meaning a single over-privileged deployment turns an application bug into a cluster-wide incident. Effective hardening removes unnecessary kernel capabilities before code ever reaches production.

1. Eliminate Privileged Workloads
Ban privileged: true pods, hostPID, and hostNetwork via admission controllers (Kyverno or OPA Gatekeeper). Drop all Linux capabilities by default and explicitly re-add only what a service genuinely requires.

2. Immutable Filesystems & Non-Root Users
Mount root filesystems read-only and write transient state to dedicated emptyDir volumes. Always specify a non-zero runAsUser alongside allowPrivilegeEscalation: false to block setuid escalation paths.

3. Zero-Trust Network Policies
Default-deny ingress and egress within each namespace, then explicitly permit required service-to-service ports. Pair network policies with scoped service account tokens and set automountServiceAccountToken: false for workloads that never call the Kubernetes API.`,
    category: "Container Security",
    readTime: 10,
    publishedAt: "Nov 20, 2024",
    imageUrl: "/src/assets/images/blog_container_security_1798475616806.jpg",
    codeSnippet: {
      language: "yaml",
      label: "Hardened Pod securityContext baseline",
      code: `securityContext:
  runAsNonRoot: true
  runAsUser: 10001
  readOnlyRootFilesystem: true
  allowPrivilegeEscalation: false
  capabilities:
    drop: ["ALL"]
  seccompProfile:
    type: RuntimeDefault`,
    },
    keyTakeaways: [
      "Drop ALL Linux capabilities and disallow privilege escalation.",
      "Enforce admission policies automatically at CI/deploy time.",
      "Disable service account token automounting unless required.",
    ],
  },
  {
    id: "advanced-threat-hunting",
    title: "Hypothesis-Driven Threat Hunting with Sigma",
    excerpt:
      "Turning MITRE ATT&CK techniques into portable, cross-SIEM detection queries that catch living-off-the-land activity.",
    content: `Adversaries increasingly blend into normal administration traffic using built-in utilities such as PowerShell, certutil, curl, and SSH. Hypothesis-driven hunting focuses on suspicious parent-child process relationships rather than static file hashes.

1. Start With a Testable Hypothesis
Frame each hunt around one ATT&CK technique—for example, "Attackers may use certutil or curl to pull staging payloads from newly registered domains."

2. Write Vendor-Neutral Sigma Logic
Author detection logic in Sigma YAML so teams can compile identical queries into Splunk SPL, Elastic KQL, or Microsoft Sentinel without maintaining forked rulesets.

3. Measure & Tune Signal Quality
Run every draft query over 14–30 days of historical telemetry, whitelist legitimate software deployment pipelines explicitly, and document expected response playbooks before promoting to alerting.`,
    category: "Threat Hunting",
    readTime: 8,
    publishedAt: "Dec 08, 2024",
    svgVariant: "threat",
    keyTakeaways: [
      "Focus on process lineage and network intent over brittle hashes.",
      "Keep detection logic portable across SIEM backends with Sigma.",
      "Validate false-positive rates across 30 days before paging on-call.",
    ],
  },
  {
    id: "zero-day-research",
    title: "Responsible Vulnerability Research Methodology",
    excerpt:
      "A disciplined workflow from source auditing and coverage-guided fuzzing to minimal PoC creation and coordinated disclosure.",
    content: `High-impact vulnerability discovery is mostly structured curiosity: narrowing complex trust boundaries into testable invariants and validating anomalies reproducibly.

1. Map Trust Boundaries First
Trace every untrusted input from HTTP headers, multipart parsers, and webhooks through deserializers, SQL builders, and shell wrappers. Focus initial auditing on complex state machines and custom parsers.

2. Combine Static Auditing With Fuzzing
Use Semgrep or CodeQL for quick pattern sweeps, then point libFuzzer or AFL++ at memory-safe boundaries and file parsers with realistic seed corpora.

3. Minimal Proof & Coordinated Disclosure
Document exact version numbers, minimal reproduction steps, impact assessment, and concrete remediation advice. Allow vendors reasonable patch timelines and collaborate cleanly on re-testing fixes.`,
    category: "Vulnerability Research",
    readTime: 10,
    publishedAt: "Dec 05, 2024",
    svgVariant: "zero-day",
    keyTakeaways: [
      "Prioritize custom parsers, auth middleware, and deserializers.",
      "Deliver minimal, reproducible PoCs with suggested fixes.",
      "Track patch verification carefully during coordinated disclosure.",
    ],
  },
  {
    id: "quantum-crypto-attacks",
    title: "Preparing for Post-Quantum Cryptography Migration",
    excerpt:
      "Practical steps for crypto-agility, hybrid key exchange, and inventorying vulnerable RSA/ECC assets before migration deadlines.",
    content: `Store-now, decrypt-later risk means sensitive long-lived data transmitted today should already be evaluated against NIST post-quantum standards such as ML-KEM (Kyber) and ML-DSA (Dilithium).

1. Build a Cryptographic Inventory
Discover where TLS terminators, internal mTLS meshes, code-signing pipelines, and JWT issuers rely on RSA-2048 or legacy ECC curves.

2. Adopt Hybrid Key Exchange
Deploy hybrid ECDHE + ML-KEM handshakes on edge proxies so security never drops below classical guarantees even as new lattice standards mature in production.

3. Design for Crypto-Agility
Avoid hardcoding algorithm assumptions inside database columns, token parsers, or certificate pinning logic. Standardize configurable cipher suites and automated rotation pipelines.`,
    category: "Cryptography",
    readTime: 9,
    publishedAt: "Nov 15, 2024",
    svgVariant: "quantum",
    keyTakeaways: [
      "Inventory long-lived secrets exposed to harvest-now/decrypt-later risk.",
      "Pilot hybrid TLS key exchange before full PQC cutover.",
      "Keep cryptographic primitives configurable for rapid rotation.",
    ],
  },
  {
    id: "ai-adversarial-attacks",
    title: "Adversarial Robustness in Security ML Systems",
    excerpt:
      "How evasion, prompt injection, and data poisoning degrade automated defenses—and practical controls to harden deployments.",
    content: `Security models operate in an explicitly adversarial setting: attackers probe decision boundaries deliberately to slip malicious payloads past classifiers.

1. Feature-Space Evasion & Padding
Malware and phishing authors append benign tokens or manipulate encoding to push confidence scores below alerting thresholds. Combining lexical features with structural behavior forces attackers to alter execution semantics, not just strings.

2. Training Data Poisoning Controls
Treat crowdsourced labels and untrusted telemetry feeds as untrusted input. Verify provenance, monitor sudden class-distribution shifts, and snapshot golden evaluation sets separately from online retraining.

3. Defense in Depth Around LLMs
Never grant autonomous LLM agents unvalidated shell, SQL, or outbound HTTP actions. Validate tool parameters with strict schemas, enforce least-privilege credentials, and log every invocation immutably.`,
    category: "AI Security",
    readTime: 10,
    publishedAt: "Nov 10, 2024",
    svgVariant: "adversarial",
    keyTakeaways: [
      "Pair semantic/behavioral features with static lexical scoring.",
      "Isolate golden evaluation datasets from live retraining feeds.",
      "Validate all AI tool calls with strict server-side schemas.",
    ],
  },
];

export const skills: Skill[] = [
  { name: "Python", level: 95, category: "programming" },
  { name: "JavaScript / TypeScript", level: 90, category: "programming" },
  { name: "C / C++", level: 88, category: "programming" },
  { name: "Bash / Shell Scripting", level: 90, category: "programming" },
  { name: "SQL", level: 86, category: "programming" },
  { name: "Java", level: 78, category: "programming" },
  { name: "PHP", level: 72, category: "programming" },

  { name: "VAPT / Ethical Hacking", level: 94, category: "security" },
  { name: "Wireshark / tcpdump / Scapy", level: 94, category: "security" },
  { name: "Nmap / Burp Suite / Metasploit", level: 93, category: "security" },
  { name: "Digital Forensics & OSINT", level: 90, category: "security" },
  { name: "SIEM / SOC Orchestration", level: 90, category: "security" },
  { name: "Cryptography & ZKP", level: 87, category: "security" },
  { name: "VPN, Sockets & Protocols (BGP/DNS)", level: 88, category: "security" },
  { name: "MITRE ATT&CK / CVSS 3.1", level: 92, category: "security" },

  { name: "PyTorch / TorchVision", level: 92, category: "ai-ml" },
  { name: "TensorFlow / Keras", level: 89, category: "ai-ml" },
  { name: "Computer Vision / OpenCV / MediaPipe", level: 93, category: "ai-ml" },
  { name: "XGBoost / Scikit-learn / SciPy", level: 91, category: "ai-ml" },
  { name: "DeepSORT / Object Tracking", level: 90, category: "ai-ml" },
  { name: "CNNs, BiLSTM, Transformers & GNNs", level: 88, category: "ai-ml" },

  { name: "React / Next.js / React Native", level: 90, category: "tools" },
  { name: "FastAPI / Node.js / Express", level: 90, category: "tools" },
  { name: "SQLite (WAL/FTS5) / MySQL / MongoDB", level: 88, category: "tools" },
  { name: "Docker & Kubernetes", level: 88, category: "tools" },
  { name: "AWS (EC2, S3, IAM)", level: 85, category: "tools" },
  { name: "Linux (Ubuntu / Kali)", level: 94, category: "tools" },
  { name: "Git & GitHub", level: 92, category: "tools" },
  { name: "Tauri 2 / Electron / Three.js", level: 84, category: "tools" },
];

export const certifications: Certification[] = [
  {
    name: "Certified Ethical Hacker (CEH) Curriculum & Labs",
    issuer: "C-DAC Noida Training",
    status: "completed",
    validUntil: "2024",
  },
  {
    name: "Deep Learning Specialization",
    issuer: "Coursera · DeepLearning.AI",
    status: "completed",
    validUntil: "2023",
  },
  {
    name: "Machine Learning by Stanford University",
    issuer: "Coursera · Stanford",
    status: "completed",
    validUntil: "2022",
  },
  {
    name: "Python for Data Science and Machine Learning",
    issuer: "Udemy",
    status: "completed",
    validUntil: "2022",
  },
  {
    name: "Google Cloud Professional Machine Learning Engineer",
    issuer: "Google Cloud",
    status: "in-progress",
    validUntil: "Expected 2026",
  },
  {
    name: "AWS Machine Learning Specialty",
    issuer: "Amazon Web Services",
    status: "in-progress",
    validUntil: "Expected 2026",
  },
];

export const FOCUS_HIGHLIGHTS = [
  { label: "Graduate Program", detail: "M.Tech CSE · IIIT Delhi", metric: "2024–2026" },
  { label: "GitHub Repositories", detail: "Public repos since Aug 2023", metric: "37 Repos" },
  { label: "Industry Experience", detail: "CFSS · C-DAC · Scaledge · InfoLabz", metric: "1+ Year" },
  { label: "Conference Research", detail: "ARES Conference Paper", metric: "Accepted" },
];

export const TECH_STACK = [
  "Python",
  "TypeScript",
  "C / C++",
  "React / Next.js 16",
  "FastAPI",
  "PyTorch",
  "TensorFlow",
  "Scapy / Wireshark",
  "eBPF / libpcap",
  "Docker",
  "Kubernetes",
  "AWS (EC2, S3, IAM)",
];
