import { Project, BlogPost, Skill, Certification } from "./types";

export const projects: Project[] = [
  {
    id: "aura-assistant",
    title: "AURA — Autonomous Reasoning Assistant",
    description:
      "Local-first personal AI assistant in Next.js 16.5, React 19.3, TypeScript & SQLite (node:sqlite): 252 permissioned tools, 50-agent Cyber/AI-ML swarm, voice studio, biometric face/voice sessions, MediaPipe gesture OS control, 3D Big Bang System Universe, and Model Lab (140 passing tests / 28 files, 40/40 benchmark scenarios).",
    category: "ai-ml",
    technologies: ["Next.js 16", "React 19", "TypeScript", "SQLite", "MediaPipe", "BM25 RAG", "Electron 28", "Docker"],
    githubUrl: "https://github.com/BHARGAV15008/AURA-A-Personal-Assistant",
    imageUrl: "https://raw.githubusercontent.com/BHARGAV15008/AURA-A-Personal-Assistant/main/assets/aura-logo.png",
    stars: 44,
    featured: true,
  },
  {
    id: "dhiyami-workspace",
    title: "Dhiyami — Personal AI & Security Studio",
    description:
      "Local-first personal AI platform (Python 3.11–3.13, Next.js 16, React 19, TypeScript, Rust/Tauri 2, SQLite) with multi-engine inference, 91 permissioned tools, streaming tool-calling agents, voice + face liveness sessions, MediaPipe gesture control, real OS automation, and LLM evaluation lab (118 tests).",
    category: "ai-ml",
    technologies: ["Python", "Next.js 16", "React 19", "TypeScript", "Tauri 2", "MediaPipe", "SQLite", "Rust"],
    githubUrl: "https://github.com/BHARGAV15008/Dhiyami-A-Personal-Assisstant",
    imageUrl: "https://raw.githubusercontent.com/BHARGAV15008/Dhiyami-A-Personal-Assisstant/main/assets/dhiyami-banner.png",
    stars: 37,
    featured: true,
  },
  {
    id: "encrypted-ids-p22",
    title: "P22: Encrypted Traffic IDS (ML)",
    description:
      "Comprehensive ML-based Intrusion Detection System designed for encrypted network traffic (HTTPS, TLS, VPN) where traditional DPI fails. Features invariance-driven feature engineering, hybrid detection frameworks, and adversarial robustness.",
    category: "networking",
    technologies: ["Python", "PyTorch", "Encrypted IDS", "TLS/HTTPS", "Feature Engineering", "Adversarial ML"],
    githubUrl: "https://github.com/BHARGAV15008/IDS-for-Encrypted-Traffic-with-ML-Encrypted-IDS-",
    stars: 42,
    featured: true,
  },
  {
    id: "mining-detection-ks",
    title: "Mining Detection From Network (KS-Test)",
    description:
      "Cryptomining detection from network traffic without inspecting internal payloads using streaming tshark capture and dual-feature Kolmogorov–Smirnov (KS) statistical testing, scaling to 9.45M+ packets with 1.0000 ROC-AUC.",
    category: "networking",
    technologies: ["Python", "tshark", "SciPy", "KS-Test", "Network Forensics", "DPI"],
    githubUrl: "https://github.com/BHARGAV15008/Mining-Detection-From-Network",
    stars: 53,
    featured: true,
  },
  {
    id: "flow-pattern-crypto",
    title: "Flow Pattern & Crypto Flow Classification",
    description:
      "M.Tech thesis pipeline for flow pattern analysis and hierarchical cryptocurrency traffic classification over 25+ GB of imbalanced network flow logs (~2,076:1 ratio), achieving 97.13% F1 and 98.80% zero-knowledge ROC-AUC.",
    category: "data-science",
    technologies: ["Python", "XGBoost", "Scikit-Learn", "NumPy", "Pandas", "Network Flow Analysis"],
    githubUrl: "https://github.com/BHARGAV15008/Flow-Pattern-and-Cryptocurrency-Flow-Classification-in-Network-Traffics",
    stars: 39,
    featured: true,
  },
  {
    id: "corporate-risk-audit-360",
    title: "360° Corporate Risk & Security Audit",
    description:
      "Automated, open-source framework for assessing corporate vulnerabilities, compliance, and physical/digital security risks across OSINT, Cloud IAM, and enterprise infrastructure.",
    category: "security",
    technologies: ["Python", "OSINT", "Cloud IAM", "Compliance", "Vulnerability Assessment"],
    githubUrl: "https://github.com/BHARGAV15008/360-Corporate-Risk-Security-Audit",
    stars: 29,
    featured: true,
  },
  {
    id: "adaptive-object-detector",
    title: "Adaptive Object Detection System v2.0",
    description:
      "Enterprise-grade real-time object detection platform built with FastAPI, multiple YOLO variants, RT-DETR, multi-object tracking, and pose estimation, packaged with Docker and Kubernetes.",
    category: "ai-ml",
    technologies: ["Python", "FastAPI", "PyTorch", "YOLOv5", "RT-DETR", "Docker", "Kubernetes"],
    githubUrl: "https://github.com/BHARGAV15008/Adaptive-Object-Detector",
    stars: 34,
    featured: false,
  },
  {
    id: "audio-video-annotation",
    title: "Audio-Video Annotation & Feature Tool",
    description:
      "Automated video & audio analysis tool that identifies objects across frames with exact entry/exit timestamps and extracts Mel-Frequency Cepstral Coefficients (MFCCs) and auditory features.",
    category: "ai-ml",
    technologies: ["Python", "DeepSORT", "OpenCV", "Librosa", "MFCC", "PyTorch"],
    githubUrl: "https://github.com/BHARGAV15008/Annotation_tool",
    stars: 31,
    featured: false,
  },
  {
    id: "finautojobs-portal",
    title: "FinAutojobs — Automated Job Portal",
    description:
      "Full-stack JavaScript job portal application deployed live on Vercel with automated job discovery and filtering workflows.",
    category: "systems",
    technologies: ["JavaScript", "React", "Node.js", "Vercel"],
    githubUrl: "https://github.com/BHARGAV15008/FinAutojobs-A-Job-Portal",
    demoUrl: "https://fin-autojobs-a-job-portal.vercel.app",
    stars: 22,
    featured: false,
  },
  {
    id: "bj-sec-portfolio",
    title: "BJ_SEC — Hacker & NetSec Portfolio",
    description:
      "Interactive cybersecurity & network engineering portfolio featuring live HTML5 Matrix digital rain, interactive SSH-style terminal (ifconfig, ss, ping), and 11 client-side security tools.",
    category: "security",
    technologies: ["React 18", "TypeScript", "Express.js", "TailwindCSS", "Web Crypto API", "GitHub Pages"],
    githubUrl: "https://github.com/BHARGAV15008/BHARGAV15008.github.io",
    demoUrl: "https://bhargav15008.github.io/",
    imageUrl: "https://raw.githubusercontent.com/BHARGAV15008/BHARGAV15008.github.io/master/docs/images/hero-banner.svg",
    stars: 48,
    featured: true,
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: "aura-readme-deep-dive",
    title: "AURA: Local-First Personal AI with 50-Agent Cyber/AI-ML Swarm",
    excerpt:
      "From the AURA GitHub README: building a single-user local-first AI assistant in Next.js 16.5, React 19.3, and node:sqlite with 252 permissioned tools, biometric sessions, and a 3D Big Bang System Universe.",
    content:
      "Imported from BHARGAV15008/AURA-A-Personal-Assistant:\n\nAURA (Autonomous Universal Reasoning Assistant) is a local-first personal AI assistant that chats, speaks, sees gestures, controls your desktop safely, and verifies it is really you before sensitive actions run.\n\nKey highlights from the repository:\n• Built with Next.js 16.5.3, React 19.3.1, strict TypeScript 5.9, and SQLite (node:sqlite).\n• 252 permissioned tools and a 50-agent Cyber/AI-ML swarm.\n• MediaPipe gesture OS control, Voice Studio, biometric verification, and a 3D Big Bang System Universe.\n• Built-in LLM Model Lab evaluation harness verified across 140 passing tests (28 files) and 40/40 benchmark scenarios.",
    category: "AI/ML",
    readTime: 10,
    publishedAt: "Dec 20, 2026",
    imageUrl:
      "https://raw.githubusercontent.com/BHARGAV15008/AURA-A-Personal-Assistant/main/assets/aura-logo.png",
  },
  {
    id: "dhiyami-readme-deep-dive",
    title: "Dhiyami: Personal AI, On Personal Devices (Tauri 2 & Security Studio)",
    excerpt:
      "From the Dhiyami GitHub README: multi-engine inference, 91 permissioned tools, voice + face liveness sessions, MediaPipe gesture control, and a built-in security & operations studio.",
    content:
      "Imported from BHARGAV15008/Dhiyami-A-Personal-Assisstant:\n\nDhiyami is a local-first personal AI platform combining Python 3.11–3.13, Node.js, Rust 1.89, Next.js 16, React 19, TypeScript, SQLite, and Tauri 2.\n\nCore capabilities:\n• Multi-engine inference with streaming tool-calling agents and 91 permissioned tools.\n• Persistent memory, voice HUD, and MediaPipe gesture + face liveness verification.\n• Real OS automation bound safely to 127.0.0.1 by default.\n• Built-in LLM evaluation lab with budget caps and 118 automated tests.",
    category: "AI/ML",
    readTime: 11,
    publishedAt: "Dec 15, 2026",
    imageUrl:
      "https://raw.githubusercontent.com/BHARGAV15008/Dhiyami-A-Personal-Assisstant/main/assets/dhiyami-banner.png",
  },
  {
    id: "p22-encrypted-ids",
    title: "P22: Encrypted Traffic Intrusion Detection System (HTTPS/TLS/VPN)",
    excerpt:
      "From the Encrypted-IDS README: solving the 90%+ encrypted traffic blind spot using invariance-driven feature engineering, hybrid ML detection, and adversarial robustness.",
    content:
      "Imported from BHARGAV15008/IDS-for-Encrypted-Traffic-with-ML-Encrypted-IDS-:\n\nWith widespread adoption of HTTPS, TLS, and VPNs, over 90% of internet traffic is encrypted—rendering traditional payload-based DPI ineffective.\n\nP22 addresses this challenge through:\n1. Invariance-driven feature engineering over encrypted flow metadata.\n2. Hybrid ML/DL detection frameworks resilient to traffic obfuscation.\n3. Adversarial robustness testing against evasion techniques.",
    category: "NETWORKING",
    readTime: 14,
    publishedAt: "Dec 12, 2025",
    imageUrl:
      "https://raw.githubusercontent.com/BHARGAV15008/BHARGAV15008.github.io/master/docs/images/terminal-demo.svg",
  },
  {
    id: "ares-cryptojacking-paper",
    title: "Detecting Pool-Based Cryptocurrency Mining under Anonymity Tools",
    excerpt:
      "ARES Conference paper & Mining-Detection-From-Network: streaming tshark + Kolmogorov–Smirnov (KS) detection without inspecting internal data, scaling to 9.45M+ packets.",
    content:
      "Published & passed at the ARES Conference (BHARGAV15008/Mining-Detection-From-Network):\n\nThis research detects covert pool-based cryptojacking traffic tunneled through anonymity-preserving tools and encrypted protocols (HTTPS/QUIC) without watching internal packet data.\n\nBy combining streaming tshark capture with nearest-pool dual-feature Kolmogorov–Smirnov (KS) testing and a log-space cKDTree classifier, the system achieves 100.00% Accuracy / 1.0000 ROC-AUC on PCAP benchmarks and 99.97% specificity on multi-capture stress tests.",
    category: "RESEARCH PAPER",
    readTime: 15,
    publishedAt: "Jun 15, 2026",
    imageUrl:
      "https://raw.githubusercontent.com/BHARGAV15008/BHARGAV15008.github.io/master/docs/images/hero-banner.svg",
  },
  {
    id: "adaptive-object-detector-v2",
    title: "Advanced Object Detection System v2.0 (FastAPI, YOLO & RT-DETR)",
    excerpt:
      "From the Adaptive-Object-Detector README: enterprise real-time object detection, tracking, and pose estimation served via FastAPI, PyTorch, Docker & Kubernetes.",
    content:
      "Imported from BHARGAV15008/Adaptive-Object-Detector:\n\nAn enterprise-grade real-time object detection platform built on Python 3.11+, FastAPI 0.104+, and PyTorch 2.1+.\n\nHighlights:\n• Supports multiple YOLO variants alongside RT-DETR for low-latency inference.\n• Provides real-time object tracking, pose estimation, and adaptive learning pipelines.\n• Containerized with Docker and ready for Kubernetes deployment.",
    category: "AI/ML",
    readTime: 9,
    publishedAt: "Nov 18, 2025",
    imageUrl:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
  },
  {
    id: "corporate-risk-360-audit",
    title: "360° Corporate Risk & Security Audit Framework",
    excerpt:
      "From the 360-Corporate-Risk-Security-Audit repo: automating corporate vulnerability assessment, compliance checks, and digital/physical security risk scoring.",
    content:
      "Imported from BHARGAV15008/360-Corporate-Risk-Security-Audit:\n\nAn automated, open-source framework for assessing corporate vulnerabilities, compliance posture, and physical/digital security risks.\n\nBuilt to unify OSINT reconnaissance, Cloud IAM auditing, and CVSS 3.1 risk scoring into actionable executive remediation reports.",
    category: "SECURITY",
    readTime: 10,
    publishedAt: "Apr 20, 2026",
    imageUrl:
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
  },
];

export const skills: Skill[] = [
  // Programming & Scripting
  { name: "Python (Security, ML & FastAPI)", level: 96, category: "programming" },
  { name: "C / C++ (Systems & Sockets)", level: 88, category: "programming" },
  { name: "TypeScript / JavaScript (React & Next.js)", level: 92, category: "programming" },
  { name: "Bash / Shell Scripting", level: 93, category: "programming" },
  { name: "SQL (MySQL, SQLite WAL/FTS5)", level: 89, category: "programming" },
  { name: "Java / PHP", level: 78, category: "programming" },

  // Cybersecurity & Threat Intelligence
  { name: "Penetration Testing (VAPT)", level: 95, category: "security" },
  { name: "Applied Cryptography & ZKP", level: 90, category: "security" },
  { name: "SIEM / SOC Orchestration", level: 92, category: "security" },
  { name: "Digital Forensics & File Carving", level: 91, category: "security" },
  { name: "MITRE ATT&CK & CVSS 3.1", level: 94, category: "security" },
  { name: "OSINT & Threat Actor Profiling", level: 89, category: "security" },
  { name: "Metasploit & Burp Suite", level: 95, category: "security" },
  { name: "YARA / Sigma Rules & Blockchain Audit", level: 88, category: "security" },

  // Networking & Protocols
  { name: "TCP/IP, UDP, DNS & BGP", level: 94, category: "networking" },
  { name: "Deep Packet Inspection (Wireshark/tshark)", level: 96, category: "networking" },
  { name: "Scapy (AF_PACKET) & eBPF / libpcap", level: 92, category: "networking" },
  { name: "JA3 / JA4 TLS Fingerprinting", level: 91, category: "networking" },
  { name: "VPN Tunneling (WireGuard / OpenVPN)", level: 90, category: "networking" },
  { name: "NetFlow / IPFIX / sFlow & Argus", level: 88, category: "networking" },

  // AI / ML & Computer Vision
  { name: "PyTorch & TorchScript / ONNX", level: 93, category: "ai-ml" },
  { name: "TensorFlow / Keras", level: 88, category: "ai-ml" },
  { name: "Scikit-Learn & XGBoost", level: 94, category: "ai-ml" },
  { name: "CNN / BiLSTM / Attention / GNN", level: 90, category: "ai-ml" },
  { name: "OpenCV, MediaPipe & DeepSORT", level: 92, category: "ai-ml" },
  { name: "NumPy, Pandas, SciPy & SHAP", level: 95, category: "ai-ml" },

  // Cloud, DevOps & Platforms
  { name: "Linux (Kali Linux, Ubuntu)", level: 95, category: "tools" },
  { name: "Docker & Kubernetes / Helm", level: 88, category: "tools" },
  { name: "AWS (EC2, S3, IAM Policies)", level: 87, category: "tools" },
  { name: "Kafka, Redis & ElasticSearch", level: 86, category: "tools" },
  { name: "Nmap, Argus & Tauri v2", level: 92, category: "tools" },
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
    issuer: "Coursera — DeepLearning.AI",
    status: "completed",
    validUntil: "2023",
  },
  {
    name: "Machine Learning by Stanford University",
    issuer: "Coursera — Stanford",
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

export const techStack = [
  { name: "Python", icon: "fab fa-python", color: "text-blue-400" },
  { name: "Kali / Linux", icon: "fab fa-linux", color: "text-slate-300" },
  { name: "Wireshark / DPI", icon: "fas fa-network-wired", color: "text-green-400" },
  { name: "PyTorch", icon: "fas fa-brain", color: "text-purple-400" },
  { name: "React / Next.js", icon: "fab fa-react", color: "text-cyan-400" },
  { name: "FastAPI / Node", icon: "fas fa-bolt", color: "text-yellow-400" },
  { name: "Docker / K8s", icon: "fab fa-docker", color: "text-blue-400" },
  { name: "Security / VAPT", icon: "fas fa-shield-alt", color: "text-red-400" },
];
