import { Project, BlogPost, Skill, Certification } from "./types";

export const projects: Project[] = [
  {
    id: "hidden-shadow-soc",
    title: "Hidden Shadow SOC Enterprise",
    description:
      "Multi-tenant SOC/NOC platform pairing a Next.js 16 + Cytoscape.js console & FastAPI gateway with a Tauri v2 + Python desktop collector. Features Lamport-clock WebSocket sync, eBPF/ETW/libpcap kernel telemetry, L2–L7 deep forensic scanning, Zero-Server-Scan IP denylist, and 398 passing tests.",
    category: "security",
    technologies: ["Next.js 16", "FastAPI", "Tauri v2", "Python", "Cytoscape.js", "eBPF/libpcap", "MITRE ATT&CK", "Kubernetes/Helm"],
    githubUrl: "https://github.com/BHARGAV15008",
    stars: 48,
    featured: true,
  },
  {
    id: "encrypted-traffic-ndr",
    title: "EncryptedTraffic NDR",
    description:
      "Enterprise Network Detection & Response combining a Hybrid CNN-BiLSTM-Attention PyTorch model with wire-speed IOC triage, JA3/JA3S/JA4 TLS fingerprinting, Post-Quantum Cryptography (PQC/HNDL) auditing, Shadow AI/LLM exfiltration detection, and a Wireshark-style React SOC console.",
    category: "networking",
    technologies: ["Python", "PyTorch", "ONNX Runtime", "FastAPI", "Kafka", "Redis", "Scapy", "JA4", "PQC/ML-KEM"],
    githubUrl: "https://github.com/BHARGAV15008",
    stars: 42,
    featured: true,
  },
  {
    id: "netspectre",
    title: "NetSpectre Traffic Analyzer",
    description:
      "High-throughput real-time network traffic analyzer & forensics suite using FastAPI, Scapy (AF_PACKET), and psutil socket-to-process fusion with 16 MB rolling PCAP chunks, SQLite WAL+FTS5, Community ID v1, JA4/HASSH, Argus RTT/jitter, NetFlow/IPFIX/sFlow, and in-browser CyberChef decoding.",
    category: "networking",
    technologies: ["Python", "FastAPI", "Scapy", "SQLite FTS5", "Next.js 16", "React 19", "YARA", "NetFlow/IPFIX"],
    githubUrl: "https://github.com/BHARGAV15008",
    stars: 39,
    featured: true,
  },
  {
    id: "crypto-mining-detection",
    title: "Cryptojacking & Flow Classification",
    description:
      "M.Tech thesis suite: streaming tshark + Kolmogorov–Smirnov (KS) cryptojacking detector scaling to 9.45M+ packets (100% Accuracy, 1.0000 ROC-AUC, 85%+ FP reduction) plus a chunked float32 XGBoost/RF pipeline over 25+ GB flow logs (97.13% F1, 98.80% zero-knowledge ROC-AUC).",
    category: "data-science",
    technologies: ["Python", "tshark", "PyShark", "XGBoost", "Scikit-Learn", "SciPy", "DPI", "KS-Test"],
    githubUrl: "https://github.com/BHARGAV15008",
    stars: 53,
    featured: true,
  },
  {
    id: "aura-assistant",
    title: "AURA — Autonomous Reasoning Assistant",
    description:
      "Local-first AI assistant in Next.js 16, React 19, TypeScript, and SQLite (37 tables) featuring streaming SSE chat, BM25-lite RAG with citations, 252 built-in tools, 50-agent Cyber/AI-ML swarm, MediaPipe face liveness + voiceprint biometric unlock, and 140 passing Vitest tests.",
    category: "ai-ml",
    technologies: ["Next.js 16", "React 19", "TypeScript", "SQLite", "MediaPipe", "BM25 RAG", "Electron 28", "Docker"],
    githubUrl: "https://github.com/BHARGAV15008",
    stars: 44,
    featured: true,
  },
  {
    id: "dhiyami-workspace",
    title: "Dhiyami — Multi-Agent AI Studio",
    description:
      "Full-stack AI operations workspace orchestrating 210+ specialist agents, 250+ tools, and a Three.js 3D humanoid interface. Includes BM25 self-learning lab, MediaPipe gesture control via /dev/uinput, scrypt + RFC 6238 TOTP 2FA, hash-chained audit logs, and Tauri 2 support.",
    category: "ai-ml",
    technologies: ["React 19", "Vite 8", "TypeScript", "Express", "Three.js", "MediaPipe", "Tauri 2", "TOTP 2FA"],
    githubUrl: "https://github.com/BHARGAV15008",
    stars: 37,
    featured: true,
  },
  {
    id: "secure-connect-vault",
    title: "SecureConnect Zero-Trust Vault",
    description:
      "Cross-platform E2EE vault using client-side PBKDF2-HMAC-SHA256 (210k iterations) and AES-256-GCM + HMAC-SHA256 (@noble/ciphers) so servers never see unwrapped keys. Includes tag-aware developer secrets, E2EE drive, RFC 6238 TOTP MFA, Manifest V3 anti-phishing extension, and sc-cli.",
    category: "security",
    technologies: ["React Native", "TypeScript", "AES-256-GCM", "PBKDF2", "TOTP MFA", "Node.js", "Express.js", "MV3 Extension"],
    githubUrl: "https://github.com/BHARGAV15008",
    stars: 35,
    featured: false,
  },
  {
    id: "vapt-risk-suite",
    title: "End-to-End VAPT & 360° Audit Suite",
    description:
      "Automated VAPT pipeline ingesting live Nmap XML scans with CVE correlation and CVSS 3.1 risk heatmaps, paired with a multi-domain 360° audit simulator covering OSINT, AWS IAM S3 PII exposure, smart contract reentrancy, and SIEM anomaly detection.",
    category: "security",
    technologies: ["Python", "Nmap", "CVSS 3.1", "OSINT", "AWS IAM", "Blockchain", "SIEM"],
    githubUrl: "https://github.com/BHARGAV15008",
    stars: 29,
    featured: false,
  },
  {
    id: "evidence-carver",
    title: "The Evidence Carver Forensics Suite",
    description:
      "Digital forensics engine utilizing signature-based file carving to recover deleted artifacts from unallocated disk space, Shannon Entropy analysis to detect hidden encrypted volumes, and automated Chain of Custody timeline logging.",
    category: "systems",
    technologies: ["Python", "Digital Forensics", "Cryptography", "Shannon Entropy", "File Carving"],
    githubUrl: "https://github.com/BHARGAV15008",
    stars: 26,
    featured: false,
  },
  {
    id: "deepsort-landmark-cv",
    title: "DeepSORT Annotation & Landmark CV",
    description:
      "Production computer vision systems built at Scaledge: 95% accuracy landmark recognition (PyTorch/TensorFlow on AWS EC2 + Kubernetes serving 1000+ users) and a 30+ FPS DeepSORT video annotation pipeline cutting manual labeling time by 70% across 500+ hours.",
    category: "ai-ml",
    technologies: ["Python", "PyTorch", "TensorFlow", "DeepSORT", "OpenCV", "AWS EC2", "Kubernetes", "Streamlit"],
    githubUrl: "https://github.com/BHARGAV15008",
    stars: 31,
    featured: false,
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: "ares-cryptojacking-paper",
    title: "Detecting Pool-Based Cryptocurrency Mining under Anonymity Preserving Tools",
    excerpt:
      "Accepted ARES Conference research paper: streaming tshark & dual-feature Kolmogorov–Smirnov (KS) statistical detection scaling to 9.45M+ packets with 100% ROC-AUC and 85%+ false positive reduction over mixed HTTPS/QUIC.",
    content:
      "Published & passed at the ARES Conference.\n\nThis research addresses covert pool-based cryptojacking traffic tunneled through anonymity-preserving tools and encrypted protocols (HTTPS/QUIC). By combining streaming packet capture (tshark) with nearest-pool dual-feature Kolmogorov–Smirnov (KS) hypothesis testing and a log-space cKDTree (k=5) classifier over 20 duration-invariant flow features, the pipeline achieves 100.00% Accuracy / 1.0000 ROC-AUC on a 130-sample PCAP benchmark and 99.97% specificity on multi-capture stress tests—without out-of-memory failures at 9.45M+ packets.",
    category: "RESEARCH PAPER",
    readTime: 15,
    publishedAt: "Jun 15, 2026",
    imageUrl:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
  },
  {
    id: "pqc-hndl-ndr",
    title: "Encrypted Traffic NDR & Post-Quantum Cryptography (HNDL) Auditing",
    excerpt:
      "Architecting a 2-stage tiered inference NDR combining wire-speed JA3/JA4 TLS fingerprinting with Hybrid CNN-BiLSTM-Attention models, SHAP explainability, and Shadow AI/LLM exfiltration detection.",
    content:
      "Modern enterprise networks are overwhelmingly encrypted, blinding legacy signature-based IDS.\n\nIn EncryptedTraffic NDR, Stage 1 performs wire-speed statistical and IOC triage using Scapy/AF_PACKET and JA3/JA3S/JA4 TLS fingerprinting, while Stage 2 runs a TorchScript/ONNX-optimized Hybrid CNN-BiLSTM-Attention model with SHAP feature attributions. The console also audits Harvest-Now-Decrypt-Later (HNDL) exposure against Post-Quantum Cryptography (ML-KEM) standards and correlates C2 beaconing via stateful Redis EWMA scoring.",
    category: "NETWORKING",
    readTime: 14,
    publishedAt: "Dec 12, 2025",
    imageUrl:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
  },
  {
    id: "zero-trust-e2ee-vault",
    title: "Engineering Zero-Trust Client-Side E2EE Vaults with PBKDF2 & AES-256-GCM",
    excerpt:
      "How SecureConnect ensures the backend only ever sees ciphertext using 210k-iteration PBKDF2-HMAC-SHA256, @noble/ciphers, RFC 6238 TOTP MFA, and Manifest V3 anti-phishing homograph defense.",
    content:
      "In a true Zero-Trust vault, key derivation and authenticated encryption must happen strictly on the client.\n\nSecureConnect derives master keys via PBKDF2-HMAC-SHA256 (210,000 iterations) and wraps per-file and per-secret keys using AES-256-GCM + HMAC-SHA256 (@noble/ciphers, @noble/hashes). Combined with SHA-256 hash-chained audit logs, RFC 6238 TOTP MFA, an in-memory secret injection CLI (sc-cli), and a Manifest V3 browser extension with homograph phishing detection, compromise of the server yields zero plaintext.",
    category: "CRYPTOGRAPHY",
    readTime: 12,
    publishedAt: "Apr 20, 2026",
    imageUrl:
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
  },
  {
    id: "ebpf-soc-lamport",
    title: "Hybrid SOC/NOC Telemetry: eBPF, Libpcap & Lamport-Clock Sync",
    excerpt:
      "Designing Hidden Shadow SOC: bridging Tauri v2 + Python desktop collectors with a Next.js 16 + Cytoscape.js graph console under a strict Zero-Server-Scan security guarantee.",
    content:
      "Distributed network intelligence requires deterministic state synchronization across edge collectors and cloud consoles.\n\nHidden Shadow SOC pairs eBPF/ETW/libpcap kernel telemetry with L2–L7 deep forensic scanning (ARP, port scan, OS fingerprint, TLS JA3/JA4) and synchronizes state over WebSockets using Lamport clocks + Last-Write-Wins (LWW) conflict resolution. A hard-blocked IP denylist enforces the Zero-Server-Scan guarantee, verified across 398 passing tests (1,708 assertions).",
    category: "SOC / NOC",
    readTime: 16,
    publishedAt: "Mar 18, 2026",
    imageUrl:
      "https://images.unsplash.com/photo-1629654297299-c8506221ca97?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
  },
  {
    id: "cdac-vapt-methodology",
    title: "Enterprise VAPT Methodology: Discovering 50+ Web & Network Vulnerabilities",
    excerpt:
      "Field notes from C-DAC Noida & CFSS audits: combining Nmap, Burp Suite, Metasploit, Wireshark, Argus, and ElasticSearch with CVSS 3.1 scoring and MITRE ATT&CK mapping.",
    content:
      "Effective vulnerability assessment pairs automated discovery with manual exploitation verification and deep packet inspection.\n\nDuring enterprise VAPT engagements at C-DAC Noida and CFSS, combining Nmap XML reconnaissance, Burp Suite manual fuzzing, and Metasploit validation uncovered 50+ vulnerabilities including SQLi, XSS, and CSRF. Correlating findings with live Wireshark, Argus, and ElasticSearch traffic telemetry enabled accurate CVSS 3.1 risk heatmaps and actionable remediation playbooks.",
    category: "VAPT",
    readTime: 10,
    publishedAt: "Nov 28, 2024",
    imageUrl:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
  },
  {
    id: "chunked-ml-25gb",
    title: "Memory-Safe Hierarchical ML Over 25+ GB of Imbalanced Network Flows",
    excerpt:
      "Processing 2,076:1 imbalanced flow logs within a strict 12 GB RAM budget using chunked float32 pipelines, cost-sensitive XGBoost + Random Forest, and Zero-Knowledge generalization.",
    content:
      "Training classifiers on multi-gigabyte network flow captures often fails due to memory exhaustion and extreme class imbalance.\n\nBy streaming 25+ GB of flow logs in chunked float32 batches across 40 bidirectional/rate/ratio features, we kept peak memory under 12 GB RAM while boosting binary detection on 799,866 test flows to 97.13% F1 and 98.13% PR-AUC, and achieving 88.02% Macro F1 across 11 classes (98.80% ROC-AUC on unseen zero-knowledge crypto classes).",
    category: "AI/ML",
    readTime: 13,
    publishedAt: "Feb 10, 2026",
    imageUrl:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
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
