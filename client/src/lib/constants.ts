import { Project, BlogPost, Skill, Certification } from "./types";

const RAW_GH = "https://raw.githubusercontent.com/BHARGAV15008";

export const projects: Project[] = [
  {
    id: "netspectre-ndr",
    title: "NetSpectre — Network Traffic & SOC Platform",
    description:
      "Unifying Wireshark, Argus, Zeek, Suricata, Arkime, OpenSearch, and CyberChef into a single high-speed NDR & SOC Forensics platform with live packet capture, process fusion, and rolling PCAP chunks.",
    details:
      "Imported from BHARGAV15008/NetSpectre-Enterprise-Network-Traffic-Analyzer-and-SOC-Telemetry-Platform:\n\n• High-throughput network analyzer powered by FastAPI, Scapy (AF_PACKET), and psutil socket-to-process fusion with 16 MB Arkime-style rolling PCAP chunks and SQLite WAL + FTS5 full-text indexing.\n• Protocols & Detection: Community ID v1 flow hashing, Argus/SPLT RTT & jitter metrics, TLS JA4/JA4S/JA4-Q/ECH/SAN & SSH HASSH fingerprinting, QUIC/Kerberos/SMB dissectors, NetFlow/IPFIX/sFlow collectors, and YARA object quarantine.\n• Analyst UI: Next.js 16 + React 19 console with KQL search, @tanstack/react-virtual 60fps Flow Explorer, Forensic Drawer, in-browser CyberChef Auto-Magic decoder, Topology Parent Lineage, and SOAR dry-run playbooks.",
    category: "networking",
    technologies: ["Python", "FastAPI", "Scapy", "SQLite WAL/FTS5", "Next.js 16", "React 19", "JA4/HASSH", "YARA", "CyberChef"],
    githubUrl: "https://github.com/BHARGAV15008/NetSpectre-Enterprise-Network-Traffic-Analyzer-and-SOC-Telemetry-Platform",
    imageUrl: `${RAW_GH}/NetSpectre-Enterprise-Network-Traffic-Analyzer-and-SOC-Telemetry-Platform/main/docs/screenshots/soc-overview.jpg`,
    screenshots: [
      `${RAW_GH}/NetSpectre-Enterprise-Network-Traffic-Analyzer-and-SOC-Telemetry-Platform/main/docs/screenshots/soc-overview.jpg`,
      `${RAW_GH}/NetSpectre-Enterprise-Network-Traffic-Analyzer-and-SOC-Telemetry-Platform/main/docs/screenshots/flow-explorer.jpg`,
      `${RAW_GH}/NetSpectre-Enterprise-Network-Traffic-Analyzer-and-SOC-Telemetry-Platform/main/docs/screenshots/flow-inspector-cyberchef.jpg`,
      `${RAW_GH}/NetSpectre-Enterprise-Network-Traffic-Analyzer-and-SOC-Telemetry-Platform/main/docs/screenshots/threat-hunting.jpg`,
      `${RAW_GH}/NetSpectre-Enterprise-Network-Traffic-Analyzer-and-SOC-Telemetry-Platform/main/docs/screenshots/capture-and-rules.jpg`,
    ],
    stars: 54,
    featured: true,
  },
  {
    id: "hs-soc-operations-centre",
    title: "Hidden Shadow SOC Operations Centre",
    description:
      "Hybrid Cloud Web (Next.js 16 + Cytoscape.js) & Cross-Platform Native Desktop (Tauri v2 + Python) Network Intelligence, Telemetry, and multi-tenant SOC/NOC platform with Unified FastAPI Gateway (:8080).",
    details:
      "Imported from BHARGAV15008/HS-SOC-Operations-Centre:\n\n• Multi-tenant SOC/NOC architecture pairing a Cloud Web Dashboard (Next.js 16 + Cytoscape.js) and Unified FastAPI Gateway with lightweight cross-platform desktop collector agents.\n• Real-Time Kernel & Network Telemetry: Lamport-clock + LWW two-way WebSocket sync, eBPF/ETW/libpcap capture, L2–L7 deep forensic scanning, and MITRE ATT&CK threat detectors.\n• Security Guarantee: Enforces a strict Zero-Server-Scan IP denylist, RBAC account-scoped isolation, SHA-256 hash-chained audit logs, and 13 operational dashboard views (D1–D13).",
    category: "security",
    technologies: ["Next.js 16", "FastAPI", "Tauri v2", "Python", "TypeScript", "Cytoscape.js", "eBPF/libpcap", "Kubernetes/Helm"],
    githubUrl: "https://github.com/BHARGAV15008/HS-SOC-Operations-Centre",
    imageUrl: `${RAW_GH}/HS-SOC-Operations-Centre/main/docs/screenshots/d1-executive-overview.png`,
    screenshots: [
      `${RAW_GH}/HS-SOC-Operations-Centre/main/docs/screenshots/d1-executive-overview.png`,
      `${RAW_GH}/HS-SOC-Operations-Centre/main/docs/screenshots/d3-alert-triage.png`,
      `${RAW_GH}/HS-SOC-Operations-Centre/main/docs/screenshots/d7-network-topology.png`,
      `${RAW_GH}/HS-SOC-Operations-Centre/main/docs/screenshots/d8-aiops-console.png`,
      `${RAW_GH}/HS-SOC-Operations-Centre/main/docs/screenshots/d11-governance.png`,
      `${RAW_GH}/HS-SOC-Operations-Centre/main/docs/screenshots/d12-enterprise-noc.png`,
      `${RAW_GH}/HS-SOC-Operations-Centre/main/docs/screenshots/d13-user-settings.png`,
    ],
    stars: 51,
    featured: true,
  },
  {
    id: "encrypted-traffic-ndr",
    title: "EncryptedTraffic NDR Platform",
    description:
      "Enterprise multi-tenant NDR for encrypted traffic analysis using a Hybrid CNN-BiLSTM-Attention PyTorch architecture, 2-stage tiered inference, JA3/JA3S/JA4 TLS fingerprinting, PQC/HNDL auditing, and Shadow AI exfiltration detection.",
    details:
      "Imported from BHARGAV15008/EncryptedTraffic-NDR-Enterprise-Network-Detection-Response-Platform:\n\n• Processes live encrypted traffic from edge sensors or local NICs without requiring payload decryption.\n• Combines wire-speed statistical triage with a preserved Hybrid CNN-BiLSTM-Attention deep learning model, SHAP explainability, and stateful Redis EWMA correlation.\n• Includes a Wireshark-style IPv4/IPv6 hex & protocol dissector, Post-Quantum Cryptography (PQC/HNDL) auditing, Shadow AI/LLM SSE exfiltration monitoring, and multi-tenant SaaS fleet management.",
    category: "networking",
    technologies: ["Python", "PyTorch", "ONNX Runtime", "FastAPI", "Kafka", "Redis", "Scapy", "JA4", "PQC/ML-KEM"],
    githubUrl: "https://github.com/BHARGAV15008/EncryptedTraffic-NDR-Enterprise-Network-Detection-Response-Platform",
    imageUrl: `${RAW_GH}/EncryptedTraffic-NDR-Enterprise-Network-Detection-Response-Platform/main/docs/screenshots/01-live-soc-topology-feed.jpg`,
    screenshots: [
      `${RAW_GH}/EncryptedTraffic-NDR-Enterprise-Network-Detection-Response-Platform/main/docs/screenshots/01-live-soc-topology-feed.jpg`,
      `${RAW_GH}/EncryptedTraffic-NDR-Enterprise-Network-Detection-Response-Platform/main/docs/screenshots/02-host-investigation-narrative.jpg`,
      `${RAW_GH}/EncryptedTraffic-NDR-Enterprise-Network-Detection-Response-Platform/main/docs/screenshots/03-wireshark-raw-ipv6-dissector.png`,
      `${RAW_GH}/EncryptedTraffic-NDR-Enterprise-Network-Detection-Response-Platform/main/docs/screenshots/04-argus-ipv4-hex-highlight.png`,
      `${RAW_GH}/EncryptedTraffic-NDR-Enterprise-Network-Detection-Response-Platform/main/docs/screenshots/05-pqc-shadow-ai-monitor.jpg`,
      `${RAW_GH}/EncryptedTraffic-NDR-Enterprise-Network-Detection-Response-Platform/main/docs/screenshots/06-saas-multitenant-fleet.png`,
    ],
    stars: 49,
    featured: true,
  },
  {
    id: "p22-enterprise-ndr",
    title: "P22 Enterprise NDR (10 Gbps+ On-Prem)",
    description:
      "Commercial, 100% on-prem multi-tenant Network Detection & Response built to scale to 10 Gbps+ of east-west & north-south mirrored traffic using HybridCnnBiLstmAttention (98.7% accuracy, 0.999 ROC-AUC).",
    details:
      "Imported from BHARGAV15008/P22-Enterprise-NDR:\n\n• Detection Model: HybridCnnBiLstmAttention (CNN + BiLSTM + Attention, 733,192 params, 7 classes, loaded strict=True) achieving 98.7% accuracy, 0.965 F1-macro, 0.972 MCC, and 0.999 ROC-AUC on CIC-Darknet2020.\n• Inference Tiers: Stage-1 microsecond triage (JA4 IOC / noise suppression) routing ~8% fast-path / ~81% deep-scan.\n• Enterprise Capabilities: Distributed edge sensors, MITRE ATT&CK entity risk correlation, deterministic on-prem AI investigation narrator, SOAR containment, SIEM/ITSM export, RBAC, and offline Ed25519 licensing.",
    category: "ai-ml",
    technologies: ["Python", "PyTorch", "HybridCnnBiLstmAttention", "FastAPI", "JA4", "SOAR", "Ed25519", "PQC"],
    githubUrl: "https://github.com/BHARGAV15008/P22-Enterprise-NDR",
    imageUrl: `${RAW_GH}/P22-Enterprise-NDR/main/docs/screenshots/02-threat-overview.png`,
    screenshots: [
      `${RAW_GH}/P22-Enterprise-NDR/main/docs/screenshots/02-threat-overview.png`,
      `${RAW_GH}/P22-Enterprise-NDR/main/docs/screenshots/03-critical-investigation.png`,
      `${RAW_GH}/P22-Enterprise-NDR/main/docs/screenshots/04-crypto-pqc-posture.png`,
      `${RAW_GH}/P22-Enterprise-NDR/main/docs/screenshots/05-shadow-ai-monitor.png`,
      `${RAW_GH}/P22-Enterprise-NDR/main/docs/screenshots/06-sensors-onboarding.png`,
      `${RAW_GH}/P22-Enterprise-NDR/main/outputs/evaluation/figures/Darknet_kpi_dashboard.png`,
    ],
    stars: 47,
    featured: true,
  },
  {
    id: "hs-soc-console",
    title: "HS-SOC Operations Console (Kernel Telemetry)",
    description:
      "Unified Network & Security Operations Console with Kernel-Level Telemetry, L2–L7 Deep Scanning, Real-Time Threat Detection, and Multi-Tenant Cloud Architecture.",
    details:
      "Imported from BHARGAV15008/HS-SOC-Operations-Console:\n\n• Features a Kernel Inspector, Connected Agents fleet view, live Network Topology map, MITRE ATT&CK coverage matrix, custom Dashboard Builder, and real-time Alert Triage.\n• Pairs low-level kernel telemetry with L2–L7 deep inspection and Zero-Server-Scan safety boundaries.",
    category: "security",
    technologies: ["TypeScript", "Next.js", "Kernel Telemetry", "L2-L7 DPI", "MITRE ATT&CK", "SOC"],
    githubUrl: "https://github.com/BHARGAV15008/HS-SOC-Operations-Console",
    imageUrl: `${RAW_GH}/HS-SOC-Operations-Console/main/download/screenshots/02-executive-overview.png`,
    screenshots: [
      `${RAW_GH}/HS-SOC-Operations-Console/main/download/screenshots/02-executive-overview.png`,
      `${RAW_GH}/HS-SOC-Operations-Console/main/download/screenshots/03-kernel-inspector.png`,
      `${RAW_GH}/HS-SOC-Operations-Console/main/download/screenshots/06-alert-triage.png`,
      `${RAW_GH}/HS-SOC-Operations-Console/main/download/screenshots/07-topology.png`,
      `${RAW_GH}/HS-SOC-Operations-Console/main/download/screenshots/10-mitre-coverage.png`,
    ],
    stars: 41,
    featured: false,
  },
  {
    id: "enterprise-soc-build-program",
    title: "Enterprise SOC Build Program (SOC-EN-2026-01)",
    description:
      "End-to-end reference implementation for an Enterprise SOC & Network Operations Platform scaling to 5,000–25,000 endpoints, combining Wazuh HA, Elasticsearch, Sigma, SOAR, AIOps, and Next.js 16.",
    details:
      "Imported from BHARGAV15008/Enterprise-SOC-Build-Program:\n\n• Backend (soc-build-program/): Wazuh HA, Elasticsearch/Kibana, Sigma rule health, SOAR playbooks, AIOps console, Discovery, Governance, Docker & automated tests.\n• Frontend (soc-web-dashboard/): Next.js 16 + TypeScript + Tailwind + Recharts + Cytoscape.js web UI covering 11 dedicated operational dashboards (D1–D11).",
    category: "security",
    technologies: ["Python", "Wazuh HA", "Elasticsearch", "Sigma Rules", "SOAR", "Next.js 16", "Cytoscape.js", "Docker"],
    githubUrl: "https://github.com/BHARGAV15008/Enterprise-SOC-Build-Program",
    imageUrl: `${RAW_GH}/Enterprise-SOC-Build-Program/main/docs/screenshots/01-executive-overview.png`,
    screenshots: [
      `${RAW_GH}/Enterprise-SOC-Build-Program/main/docs/screenshots/01-executive-overview.png`,
      `${RAW_GH}/Enterprise-SOC-Build-Program/main/docs/screenshots/02-soc-operations.png`,
      `${RAW_GH}/Enterprise-SOC-Build-Program/main/docs/screenshots/04-threat-hunter.png`,
      `${RAW_GH}/Enterprise-SOC-Build-Program/main/docs/screenshots/06-mitre-coverage.png`,
      `${RAW_GH}/Enterprise-SOC-Build-Program/main/docs/screenshots/08-aiops-console.png`,
      `${RAW_GH}/Enterprise-SOC-Build-Program/main/docs/screenshots/10-compliance-reporting.png`,
    ],
    stars: 45,
    featured: false,
  },
  {
    id: "aura-assistant",
    title: "AURA — Autonomous Reasoning Assistant",
    description:
      "Local-first personal AI assistant in Next.js 16.5, React 19.3, TypeScript & SQLite (node:sqlite): 252 permissioned tools, 50-agent Cyber/AI-ML swarm, voice studio, biometric sessions, MediaPipe gesture OS control, 3D Big Bang System Universe, and Model Lab (140 tests).",
    details:
      "Imported from BHARGAV15008/AURA-A-Personal-Assistant:\n\n• Single-user local-first AI workspace storing conversations, memories, and knowledge locally in SQLite.\n• Features 252 permissioned tools, 50-agent Cyber/AI-ML swarm, MediaPipe hand-gesture OS control, Voice Studio, face/voice biometric verification, 3D Big Bang System Universe, and a budgeted Model Lab evaluation harness (140 passing tests / 28 files, 40/40 benchmark scenarios).",
    category: "ai-ml",
    technologies: ["Next.js 16", "React 19", "TypeScript", "SQLite", "MediaPipe", "BM25 RAG", "Electron 28", "Docker"],
    githubUrl: "https://github.com/BHARGAV15008/AURA-A-Personal-Assistant",
    imageUrl: `${RAW_GH}/AURA-A-Personal-Assistant/main/assets/aura-banner.png`,
    screenshots: [
      `${RAW_GH}/AURA-A-Personal-Assistant/main/assets/aura-banner.png`,
      `${RAW_GH}/AURA-A-Personal-Assistant/main/portfolio/screenshots/01-home.png`,
      `${RAW_GH}/AURA-A-Personal-Assistant/main/portfolio/screenshots/02-chat.png`,
      `${RAW_GH}/AURA-A-Personal-Assistant/main/portfolio/screenshots/03-visualisation.png`,
      `${RAW_GH}/AURA-A-Personal-Assistant/main/portfolio/screenshots/04-model-lab.png`,
      `${RAW_GH}/AURA-A-Personal-Assistant/main/portfolio/screenshots/07-security.png`,
      `${RAW_GH}/AURA-A-Personal-Assistant/main/portfolio/screenshots/09-tools.png`,
    ],
    stars: 44,
    featured: true,
  },
  {
    id: "dhiyami-workspace",
    title: "Dhiyami — Personal AI & Security Studio",
    description:
      "Local-first personal AI platform (Python 3.11–3.13, Next.js 16, React 19, TypeScript, Rust/Tauri 2, SQLite) with multi-engine inference, 91 permissioned tools, voice + face liveness sessions, MediaPipe gesture control, and LLM eval lab (118 tests).",
    details:
      "Imported from BHARGAV15008/Dhiyami-A-Personal-Assisstant:\n\n• Multi-engine local inference with tool-using agents, persistent memory, and Voice Studio (internet search + voice cloning).\n• Built-in Ops Swarm security & operations studio, MediaPipe gesture + face liveness sessions, and default 127.0.0.1 binding with Tauri 2 desktop/Android packaging.",
    category: "ai-ml",
    technologies: ["Python", "Next.js 16", "React 19", "TypeScript", "Tauri 2", "MediaPipe", "SQLite", "Rust"],
    githubUrl: "https://github.com/BHARGAV15008/Dhiyami-A-Personal-Assisstant",
    imageUrl: `${RAW_GH}/Dhiyami-A-Personal-Assisstant/main/assets/dhiyami-banner.png`,
    screenshots: [
      `${RAW_GH}/Dhiyami-A-Personal-Assisstant/main/assets/dhiyami-banner.png`,
      `${RAW_GH}/Dhiyami-A-Personal-Assisstant/main/assets/screenshots/dhiyami-hud.png`,
      `${RAW_GH}/Dhiyami-A-Personal-Assisstant/main/assets/screenshots/voice-studio-internet.png`,
      `${RAW_GH}/Dhiyami-A-Personal-Assisstant/main/assets/screenshots/ops-swarm-report.png`,
      `${RAW_GH}/Dhiyami-A-Personal-Assisstant/main/assets/screenshots/ops-swarm-agents.png`,
    ],
    stars: 37,
    featured: true,
  },
  {
    id: "garuda-files",
    title: "Garuda Files — Native Linux & Cloud Explorer",
    description:
      "Fast, native-feeling file manager for Garuda Linux & Arch desktops: Electron + Next.js 14 + React 18 shipped as a native pacman package with sudo unlock, Google Drive / WebDAV / rclone clouds, and root/normal terminal spawn.",
    details:
      "Imported from BHARGAV15008/Garuda-Files:\n\n• Browse local & external drives, unlock permission-locked directories via sudo, mount Google Drive / WebDAV / rclone cloud storage, and pop a root or user terminal into any directory.\n• Adapts seamlessly from ultrawide monitors down to mobile screens with dark/light themes, table/grid views, VSCode-style file icons, and instant file preview modal.",
    category: "systems",
    technologies: ["JavaScript", "Next.js 14", "React 18", "Electron", "Arch/Pacman", "rclone", "WebDAV"],
    githubUrl: "https://github.com/BHARGAV15008/Garuda-Files",
    imageUrl: `${RAW_GH}/Garuda-Files/main/docs/screenshots/main-dark.png`,
    screenshots: [
      `${RAW_GH}/Garuda-Files/main/docs/screenshots/main-dark.png`,
      `${RAW_GH}/Garuda-Files/main/docs/screenshots/table-view.png`,
      `${RAW_GH}/Garuda-Files/main/docs/screenshots/cloud-connect.png`,
      `${RAW_GH}/Garuda-Files/main/docs/screenshots/preview-modal.png`,
      `${RAW_GH}/Garuda-Files/main/docs/screenshots/search-filter.png`,
    ],
    stars: 33,
    featured: true,
  },
  {
    id: "mining-detection-ks",
    title: "Mining Detection & Crypto Flow Thesis",
    description:
      "M.Tech thesis & ARES paper: streaming tshark + dual-feature Kolmogorov–Smirnov (KS) cryptojacking detector scaling to 9.45M+ packets (1.0000 ROC-AUC) + chunked float32 XGBoost pipeline over 25+ GB flow logs.",
    details:
      "Imported from BHARGAV15008/Mining-Detection-From-Network & Flow-Pattern-and-Cryptocurrency-Flow-Classification-in-Network-Traffics:\n\n• Detects pool-based cryptocurrency mining under anonymity-preserving tools and encrypted HTTPS/QUIC traffic without inspecting internal payloads.\n• Achieves 100.00% Accuracy / 1.0000 ROC-AUC on PCAP benchmarks, 99.97% specificity on multi-capture stress tests, and 97.13% F1 / 98.80% zero-knowledge ROC-AUC over 25+ GB of 2,076:1 imbalanced flow logs.",
    category: "data-science",
    technologies: ["Python", "tshark", "SciPy", "XGBoost", "Scikit-Learn", "KS-Test", "Network Forensics"],
    githubUrl: "https://github.com/BHARGAV15008/Mining-Detection-From-Network",
    stars: 53,
    featured: false,
  },
  {
    id: "adaptive-object-detector",
    title: "Adaptive Object Detector v2.0 & Annotation",
    description:
      "Enterprise real-time object detection platform (FastAPI, YOLOv5, RT-DETR, pose estimation, Docker/K8s) paired with an Audio-Video Annotation tool using DeepSORT and Librosa MFCC extraction.",
    details:
      "Imported from BHARGAV15008/Adaptive-Object-Detector & Annotation_tool:\n\n• FastAPI + PyTorch 2.1 inference server supporting multiple YOLO variants and RT-DETR for real-time detection, tracking, and pose estimation.\n• Companion DeepSORT annotation pipeline outputs frame-accurate entry/exit timestamps and Mel-Frequency Cepstral Coefficients (MFCCs).",
    category: "ai-ml",
    technologies: ["Python", "FastAPI", "PyTorch", "YOLOv5", "RT-DETR", "DeepSORT", "Docker", "Kubernetes"],
    githubUrl: "https://github.com/BHARGAV15008/Adaptive-Object-Detector",
    stars: 34,
    featured: false,
  },
  {
    id: "bj-sec-portfolio",
    title: "BJ_SEC — Hacker & NetSec Portfolio",
    description:
      "Interactive cybersecurity & network engineering portfolio featuring live HTML5 Matrix digital rain, interactive SSH-style terminal (ifconfig, ss, ping), and 11 client-side security tools deployed on GitHub Pages.",
    details:
      "Imported from BHARGAV15008/BHARGAV15008.github.io:\n\n• Features an animated boot decryption sequence, HTML5 Canvas Matrix rain, CRT scanlines, interactive bash-like terminal, and 11 security tools (JWT Decoder, Hash Generator, Malware Analyzer, Network Scanner, Payload Generator, Forensics Toolkit, Threat Intel Lookup).",
    category: "security",
    technologies: ["React 18", "TypeScript", "Express.js", "TailwindCSS", "Web Crypto API", "GitHub Pages"],
    githubUrl: "https://github.com/BHARGAV15008/BHARGAV15008.github.io",
    demoUrl: "https://bhargav15008.github.io/",
    imageUrl: `${RAW_GH}/BHARGAV15008.github.io/master/docs/images/hero-banner.svg`,
    screenshots: [
      `${RAW_GH}/BHARGAV15008.github.io/master/docs/images/hero-banner.svg`,
      `${RAW_GH}/BHARGAV15008.github.io/master/docs/images/terminal-demo.svg`,
    ],
    stars: 48,
    featured: false,
  },
  {
    id: "ids-encrypted-traffic-ml",
    title: "P22: Encrypted Traffic IDS (ML Pipeline)",
    description:
      "Machine learning Intrusion Detection System for encrypted network traffic (HTTPS, TLS, VPN) where traditional DPI fails, featuring invariance-driven feature engineering and adversarial robustness.",
    details:
      "Imported from BHARGAV15008/IDS-for-Encrypted-Traffic-with-ML-Encrypted-IDS-:\n\n• Addresses the 90%+ encrypted traffic blind spot using invariance-driven feature engineering, Random Forest / hybrid DL classifiers, and ROC/confusion matrix evaluation across 15s and 30s flow windows.",
    category: "networking",
    technologies: ["Python", "Scikit-Learn", "PyTorch", "Encrypted IDS", "TLS/VPN", "Feature Engineering"],
    githubUrl: "https://github.com/BHARGAV15008/IDS-for-Encrypted-Traffic-with-ML-Encrypted-IDS-",
    imageUrl: `${RAW_GH}/IDS-for-Encrypted-Traffic-with-ML-Encrypted-IDS-/main/encrypted_traffic_classification.png`,
    screenshots: [
      `${RAW_GH}/IDS-for-Encrypted-Traffic-with-ML-Encrypted-IDS-/main/encrypted_traffic_classification.png`,
      `${RAW_GH}/IDS-for-Encrypted-Traffic-with-ML-Encrypted-IDS-/main/ml_project_pipeline.png`,
      `${RAW_GH}/IDS-for-Encrypted-Traffic-with-ML-Encrypted-IDS-/main/04_Source_Code/test_results/visualizations/roc_curves_RandomForest_A1_30s.png`,
    ],
    stars: 42,
    featured: false,
  },
  {
    id: "flow-pattern-crypto-classification",
    title: "Flow Pattern & Crypto Flow Classification",
    description:
      "Hierarchical ML pipeline over 25+ GB of imbalanced network flow logs (~2,076:1 ratio) achieving 97.13% F1, 88.02% Macro F1 (11-class), and 98.80% Zero-Knowledge ROC-AUC.",
    details:
      "Imported from BHARGAV15008/Flow-Pattern-and-Cryptocurrency-Flow-Classification-in-Network-Traffics:\n\n• Chunked float32 streaming pipeline within a 12 GB RAM budget using 40 bidirectional/rate/ratio flow features.",
    category: "data-science",
    technologies: ["Python", "XGBoost", "Scikit-Learn", "NumPy", "Pandas", "Flow Forensics"],
    githubUrl: "https://github.com/BHARGAV15008/Flow-Pattern-and-Cryptocurrency-Flow-Classification-in-Network-Traffics",
    stars: 39,
    featured: false,
  },
  {
    id: "corporate-risk-360",
    title: "360° Corporate Risk & Security Audit",
    description:
      "Automated, open-source framework for assessing corporate vulnerabilities, compliance, and physical/digital security risks across OSINT and Cloud IAM.",
    category: "security",
    technologies: ["Python", "OSINT", "Cloud IAM", "Compliance", "Risk Assessment"],
    githubUrl: "https://github.com/BHARGAV15008/360-Corporate-Risk-Security-Audit",
    stars: 29,
    featured: false,
  },
  {
    id: "cyber-security-internship",
    title: "Cyber Security Internship Toolkits (CFSS)",
    description:
      "Suite of six security simulation toolkits covering VAPT, Digital Forensics, OSINT Threat Actor Profiling, SIEM/SOC anomaly detection, and Cloud/Blockchain auditing.",
    category: "security",
    technologies: ["Python", "VAPT", "Digital Forensics", "OSINT", "SIEM/SOC", "MITRE ATT&CK"],
    githubUrl: "https://github.com/BHARGAV15008/Cyber-Security-Internship",
    stars: 27,
    featured: false,
  },
  {
    id: "audio-video-annotation",
    title: "Audio-Video Annotation & Feature Tool",
    description:
      "Automated video & audio analysis tool that tracks objects across frames with exact entry/exit timestamps and extracts Mel-Frequency Cepstral Coefficients (MFCCs).",
    category: "ai-ml",
    technologies: ["Python", "DeepSORT", "OpenCV", "Librosa", "MFCC", "PyTorch"],
    githubUrl: "https://github.com/BHARGAV15008/Annotation_tool",
    stars: 31,
    featured: false,
  },
  {
    id: "google-landmark-detection",
    title: "Google Landmark Detection System",
    description:
      "AI-powered landmark recognition platform achieving 95% accuracy using reverse visual image search, SIFT/ORB feature matching, and CNN classification.",
    category: "ai-ml",
    technologies: ["Python", "PyTorch", "TensorFlow", "Computer Vision", "AWS EC2", "Kubernetes"],
    githubUrl: "https://github.com/BHARGAV15008/Google-Landmark-Detection",
    stars: 28,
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
    id: "astronomical-event-sim",
    title: "Astronomical Event Simulator",
    description:
      "Interactive celestial mechanics & physics simulation tool calculating orbital trajectories, solar/lunar eclipses, and planetary transits.",
    category: "data-science",
    technologies: ["Python", "Jupyter", "Numerical Simulation", "Data Visualization"],
    githubUrl: "https://github.com/BHARGAV15008/Astronomical-Event-Simulation",
    stars: 20,
    featured: false,
  },
  {
    id: "gcloud-microservice-analysis",
    title: "Google Cloud Microservice E-Commerce Analysis",
    description:
      "Distributed Go/cloud-native e-commerce microservice architecture instrumentation and performance analysis on Google Cloud.",
    category: "systems",
    technologies: ["Go", "Google Cloud", "Microservices", "Kubernetes"],
    githubUrl: "https://github.com/BHARGAV15008/Google-cloud-microservice-demo-for-e-commerce-Analysis",
    stars: 19,
    featured: false,
  },
  {
    id: "cryptography-resource-manager",
    title: "Cryptography Resource Manager",
    description:
      "JavaScript cryptographic tooling and resource management utility for secure key handling and cipher workflows.",
    category: "security",
    technologies: ["JavaScript", "Cryptography", "Security Tooling"],
    githubUrl: "https://github.com/BHARGAV15008/Cryptography-Resource-Manager",
    stars: 18,
    featured: false,
  },
  {
    id: "resume-format-iiitd",
    title: "IIIT Delhi Interactive Resume Template",
    description:
      "Clean, customizable HTML/CSS/JS resume format tailored for IIIT Delhi engineering and cybersecurity placements.",
    category: "systems",
    technologies: ["HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/BHARGAV15008/Resume-Format",
    imageUrl: `${RAW_GH}/Resume-Format/main/images/screenshot1.png`,
    screenshots: [
      `${RAW_GH}/Resume-Format/main/images/screenshot1.png`,
      `${RAW_GH}/Resume-Format/main/images/screenshot2.png`,
    ],
    stars: 24,
    featured: false,
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: "netspectre-soc-deep-dive",
    title: "NetSpectre: Unifying Wireshark, Zeek, Suricata & CyberChef in One NDR",
    excerpt:
      "From the NetSpectre README: building a high-speed NDR & SOC forensics platform with AF_PACKET capture, psutil socket-to-process fusion, 16 MB Arkime PCAP chunks, and SQLite WAL+FTS5.",
    content:
      "Imported from BHARGAV15008/NetSpectre-Enterprise-Network-Traffic-Analyzer-and-SOC-Telemetry-Platform:\n\nNetSpectre unifies Wireshark, Argus, Zeek, Suricata, Arkime, OpenSearch, and CyberChef into a single high-speed NDR & SOC Forensics platform.\n\nArchitecture Highlights:\n• FastAPI + Scapy (AF_PACKET) + psutil socket-to-process fusion with 16 MB rolling PCAP chunks.\n• SQLite WAL + FTS5 full-text indexing and bounded queues for deterministic low-latency querying.\n• Community ID v1, Argus/SPLT RTT & jitter, TLS JA4/JA4S/JA4-Q/ECH/SAN, SSH HASSH, NetFlow/IPFIX/sFlow collectors, and YARA HTTP object quarantine.\n• Next.js 16 + React 19 UI featuring KQL search, @tanstack/react-virtual 60fps Flow Explorer, Forensic Drawer, in-browser CyberChef Auto-Magic decoder, and SOAR dry-run playbooks.",
    category: "NETWORKING",
    readTime: 14,
    publishedAt: "Jan 1, 2027",
    imageUrl: `${RAW_GH}/NetSpectre-Enterprise-Network-Traffic-Analyzer-and-SOC-Telemetry-Platform/main/docs/screenshots/soc-overview.jpg`,
    screenshots: [
      `${RAW_GH}/NetSpectre-Enterprise-Network-Traffic-Analyzer-and-SOC-Telemetry-Platform/main/docs/screenshots/soc-overview.jpg`,
      `${RAW_GH}/NetSpectre-Enterprise-Network-Traffic-Analyzer-and-SOC-Telemetry-Platform/main/docs/screenshots/flow-explorer.jpg`,
      `${RAW_GH}/NetSpectre-Enterprise-Network-Traffic-Analyzer-and-SOC-Telemetry-Platform/main/docs/screenshots/flow-inspector-cyberchef.jpg`,
      `${RAW_GH}/NetSpectre-Enterprise-Network-Traffic-Analyzer-and-SOC-Telemetry-Platform/main/docs/screenshots/threat-hunting.jpg`,
      `${RAW_GH}/NetSpectre-Enterprise-Network-Traffic-Analyzer-and-SOC-Telemetry-Platform/main/docs/screenshots/capture-and-rules.jpg`,
    ],
  },
  {
    id: "hs-soc-operations-centre-dive",
    title: "Hidden Shadow SOC: Hybrid Cloud Web + Tauri v2 Kernel Telemetry",
    excerpt:
      "From HS-SOC-Operations-Centre: architecting a multi-tenant SOC/NOC pairing a Next.js 16 + Cytoscape.js console with eBPF/ETW/libpcap desktop collectors and Zero-Server-Scan security.",
    content:
      "Imported from BHARGAV15008/HS-SOC-Operations-Centre:\n\nHidden Shadow SOC Enterprise Platform unifies Security Operations (SOC) and Network Operations (NOC) across cloud dashboards and native cross-platform agents.\n\nKey Subsystems:\n• Unified FastAPI Gateway (:8080) + Next.js 16 + Cytoscape.js topology graph (13 operational views D1–D13).\n• Lamport-clock + LWW two-way WebSocket sync with eBPF/ETW/libpcap kernel telemetry and L2–L7 deep forensic scanning.\n• Strict Zero-Server-Scan security guarantee via hard-blocked IP denylist, multi-tenant RBAC, and SHA-256 hash-chained audit logs.",
    category: "SOC / NOC",
    readTime: 15,
    publishedAt: "Dec 31, 2026",
    imageUrl: `${RAW_GH}/HS-SOC-Operations-Centre/main/docs/screenshots/d1-executive-overview.png`,
    screenshots: [
      `${RAW_GH}/HS-SOC-Operations-Centre/main/docs/screenshots/d1-executive-overview.png`,
      `${RAW_GH}/HS-SOC-Operations-Centre/main/docs/screenshots/d3-alert-triage.png`,
      `${RAW_GH}/HS-SOC-Operations-Centre/main/docs/screenshots/d7-network-topology.png`,
      `${RAW_GH}/HS-SOC-Operations-Centre/main/docs/screenshots/d8-aiops-console.png`,
      `${RAW_GH}/HS-SOC-Operations-Centre/main/docs/screenshots/d12-enterprise-noc.png`,
    ],
  },
  {
    id: "p22-encrypted-ndr-dive",
    title: "P22 & EncryptedTraffic NDR: 10 Gbps+ Encrypted IDS with PQC Auditing",
    excerpt:
      "From P22-Enterprise-NDR & EncryptedTraffic-NDR: scaling HybridCnnBiLstmAttention (98.7% accuracy, 0.999 ROC-AUC) with JA4 fingerprinting, Shadow AI monitoring, and Wireshark dissectors.",
    content:
      "Imported from BHARGAV15008/P22-Enterprise-NDR & EncryptedTraffic-NDR:\n\nWith 90%+ of modern traffic encrypted, P22 wraps a preserved HybridCnnBiLstmAttention PyTorch model (733,192 params, 7 classes, 98.7% accuracy, 0.965 F1-macro, 0.999 ROC-AUC on CIC-Darknet2020) in a 10 Gbps+ production NDR.\n\nHighlights:\n• 2-Stage Tiered Inference: Stage-1 microsecond JA4 IOC triage (~8% fast-path) feeding Stage-2 deep inspection (~81% deep-scan).\n• Post-Quantum Cryptography (PQC/HNDL) posture auditing, Shadow AI/LLM SSE exfiltration detection, stateful Redis EWMA correlation, Wireshark-style IPv4/IPv6 hex dissector, and offline Ed25519 licensing.",
    category: "NETWORKING",
    readTime: 16,
    publishedAt: "Dec 31, 2026",
    imageUrl: `${RAW_GH}/EncryptedTraffic-NDR-Enterprise-Network-Detection-Response-Platform/main/docs/screenshots/01-live-soc-topology-feed.jpg`,
    screenshots: [
      `${RAW_GH}/EncryptedTraffic-NDR-Enterprise-Network-Detection-Response-Platform/main/docs/screenshots/01-live-soc-topology-feed.jpg`,
      `${RAW_GH}/EncryptedTraffic-NDR-Enterprise-Network-Detection-Response-Platform/main/docs/screenshots/03-wireshark-raw-ipv6-dissector.png`,
      `${RAW_GH}/EncryptedTraffic-NDR-Enterprise-Network-Detection-Response-Platform/main/docs/screenshots/04-argus-ipv4-hex-highlight.png`,
      `${RAW_GH}/P22-Enterprise-NDR/main/docs/screenshots/04-crypto-pqc-posture.png`,
      `${RAW_GH}/P22-Enterprise-NDR/main/docs/screenshots/05-shadow-ai-monitor.png`,
      `${RAW_GH}/P22-Enterprise-NDR/main/outputs/evaluation/figures/Darknet_kpi_dashboard.png`,
    ],
  },
  {
    id: "aura-readme-deep-dive",
    title: "AURA: Local-First Personal AI with 50-Agent Cyber/AI-ML Swarm",
    excerpt:
      "From the AURA GitHub README: Next.js 16.5, React 19.3, and node:sqlite workspace with 252 permissioned tools, biometric face/voice sessions, MediaPipe gestures, and 3D System Universe.",
    content:
      "Imported from BHARGAV15008/AURA-A-Personal-Assistant:\n\nAURA (Autonomous Universal Reasoning Assistant) is a local-first personal AI assistant that chats, speaks, sees gestures, controls your desktop safely, and verifies it is really you before sensitive actions run.\n\n• Built with Next.js 16.5.3, React 19.3.1, strict TypeScript 5.9, and SQLite (node:sqlite).\n• 252 permissioned tools, 50-agent Cyber/AI-ML swarm, MediaPipe gesture OS control, Voice Studio, and 3D Big Bang System Universe.\n• Verified across 140 passing tests (28 files) and 40/40 benchmark scenarios.",
    category: "AI/ML",
    readTime: 10,
    publishedAt: "Dec 26, 2026",
    imageUrl: `${RAW_GH}/AURA-A-Personal-Assistant/main/assets/aura-banner.png`,
    screenshots: [
      `${RAW_GH}/AURA-A-Personal-Assistant/main/assets/aura-banner.png`,
      `${RAW_GH}/AURA-A-Personal-Assistant/main/portfolio/screenshots/01-home.png`,
      `${RAW_GH}/AURA-A-Personal-Assistant/main/portfolio/screenshots/03-visualisation.png`,
      `${RAW_GH}/AURA-A-Personal-Assistant/main/portfolio/screenshots/04-model-lab.png`,
      `${RAW_GH}/AURA-A-Personal-Assistant/main/portfolio/screenshots/07-security.png`,
    ],
  },
  {
    id: "garuda-files-linux-dive",
    title: "Garuda Files: Building a Native Arch/Garuda Desktop File Manager",
    excerpt:
      "From Garuda-Files: wrapping Next.js 14 + React 18 in a slim Electron shell shipped as a native pacman package with sudo unlock, rclone/WebDAV clouds, and terminal spawning.",
    content:
      "Imported from BHARGAV15008/Garuda-Files:\n\nA fast, native-feeling file manager for Garuda Linux and Arch-based desktops.\n\n• Browse home & external drives, unlock permission-locked directories with sudo, and connect Google Drive, WebDAV, or rclone clouds.\n• Pop a root or normal terminal into any folder, open files with installed native apps, and preview media inline across responsive dark/light layouts.",
    category: "LINUX",
    readTime: 9,
    publishedAt: "Dec 31, 2026",
    imageUrl: `${RAW_GH}/Garuda-Files/main/docs/screenshots/main-dark.png`,
    screenshots: [
      `${RAW_GH}/Garuda-Files/main/docs/screenshots/main-dark.png`,
      `${RAW_GH}/Garuda-Files/main/docs/screenshots/table-view.png`,
      `${RAW_GH}/Garuda-Files/main/docs/screenshots/cloud-connect.png`,
      `${RAW_GH}/Garuda-Files/main/docs/screenshots/preview-modal.png`,
    ],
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
    imageUrl: `${RAW_GH}/BHARGAV15008.github.io/master/docs/images/hero-banner.svg`,
    screenshots: [
      `${RAW_GH}/BHARGAV15008.github.io/master/docs/images/hero-banner.svg`,
      `${RAW_GH}/BHARGAV15008.github.io/master/docs/images/terminal-demo.svg`,
    ],
  },
  {
    id: "hs-soc-console-kernel-dive",
    title: "HS-SOC Operations Console: Kernel Telemetry & L2–L7 Inspection",
    excerpt:
      "From HS-SOC-Operations-Console: unified network & security operations with Kernel Inspector, Connected Agents fleet, MITRE coverage matrix, and custom Dashboard Builder.",
    content:
      "Imported from BHARGAV15008/HS-SOC-Operations-Console:\n\n• Real-time Kernel Inspector paired with L2–L7 deep network scanning and multi-tenant cloud architecture.\n• Includes live Network Topology, Connected Agents monitoring, Alert Triage, MITRE ATT&CK coverage heatmaps, and a drag-and-drop Dashboard Builder.",
    category: "SOC / NOC",
    readTime: 12,
    publishedAt: "Dec 31, 2026",
    imageUrl: `${RAW_GH}/HS-SOC-Operations-Console/main/download/screenshots/03-kernel-inspector.png`,
    screenshots: [
      `${RAW_GH}/HS-SOC-Operations-Console/main/download/screenshots/02-executive-overview.png`,
      `${RAW_GH}/HS-SOC-Operations-Console/main/download/screenshots/03-kernel-inspector.png`,
      `${RAW_GH}/HS-SOC-Operations-Console/main/download/screenshots/06-alert-triage.png`,
      `${RAW_GH}/HS-SOC-Operations-Console/main/download/screenshots/07-topology.png`,
      `${RAW_GH}/HS-SOC-Operations-Console/main/download/screenshots/10-mitre-coverage.png`,
    ],
  },
  {
    id: "enterprise-soc-build-program-dive",
    title: "Enterprise SOC Build Program: Wazuh HA, Elastic, Sigma & SOAR",
    excerpt:
      "From Enterprise-SOC-Build-Program (SOC-EN-2026-01): scaling a reference SOC/NOC to 5,000–25,000 endpoints across hybrid on-prem + AWS/Azure.",
    content:
      "Imported from BHARGAV15008/Enterprise-SOC-Build-Program:\n\n• Combines Wazuh HA, Elasticsearch/Kibana, Sigma rule health monitoring, automated SOAR playbooks, AIOps anomaly console, and compliance reporting.\n• Next.js 16 + Cytoscape.js dashboard covering 11 dedicated operational views (D1–D11).",
    category: "SECURITY",
    readTime: 13,
    publishedAt: "Dec 31, 2026",
    imageUrl: `${RAW_GH}/Enterprise-SOC-Build-Program/main/docs/screenshots/01-executive-overview.png`,
    screenshots: [
      `${RAW_GH}/Enterprise-SOC-Build-Program/main/docs/screenshots/01-executive-overview.png`,
      `${RAW_GH}/Enterprise-SOC-Build-Program/main/docs/screenshots/02-soc-operations.png`,
      `${RAW_GH}/Enterprise-SOC-Build-Program/main/docs/screenshots/04-threat-hunter.png`,
      `${RAW_GH}/Enterprise-SOC-Build-Program/main/docs/screenshots/06-mitre-coverage.png`,
      `${RAW_GH}/Enterprise-SOC-Build-Program/main/docs/screenshots/08-aiops-console.png`,
    ],
  },
  {
    id: "dhiyami-personal-ai-dive",
    title: "Dhiyami: Personal AI, Voice Studio & Ops Swarm (Tauri 2)",
    excerpt:
      "From Dhiyami-A-Personal-Assisstant: multi-engine local inference, 91 permissioned tools, voice cloning + face liveness, and MediaPipe gesture control.",
    content:
      "Imported from BHARGAV15008/Dhiyami-A-Personal-Assisstant:\n\n• Local-first personal AI platform combining Python, Next.js 16, React 19, TypeScript, Rust/Tauri 2, and SQLite.\n• Features Voice Studio (internet-grounded TTS + voice cloning), Ops Swarm security studio, MediaPipe gesture/liveness sessions, and 118 automated tests.",
    category: "AI/ML",
    readTime: 11,
    publishedAt: "Dec 24, 2026",
    imageUrl: `${RAW_GH}/Dhiyami-A-Personal-Assisstant/main/assets/dhiyami-banner.png`,
    screenshots: [
      `${RAW_GH}/Dhiyami-A-Personal-Assisstant/main/assets/dhiyami-banner.png`,
      `${RAW_GH}/Dhiyami-A-Personal-Assisstant/main/assets/screenshots/dhiyami-hud.png`,
      `${RAW_GH}/Dhiyami-A-Personal-Assisstant/main/assets/screenshots/voice-studio-internet.png`,
      `${RAW_GH}/Dhiyami-A-Personal-Assisstant/main/assets/screenshots/ops-swarm-report.png`,
      `${RAW_GH}/Dhiyami-A-Personal-Assisstant/main/assets/screenshots/ops-swarm-agents.png`,
    ],
  },
  {
    id: "ids-encrypted-traffic-ml-dive",
    title: "Encrypted Traffic IDS: Solving the 90%+ HTTPS/TLS/VPN Blind Spot",
    excerpt:
      "From IDS-for-Encrypted-Traffic-with-ML-Encrypted-IDS-: invariance-driven feature engineering, Random Forest / DL classification, and ROC analysis.",
    content:
      "Imported from BHARGAV15008/IDS-for-Encrypted-Traffic-with-ML-Encrypted-IDS-:\n\n• Addresses encrypted communication protocols (HTTPS, TLS, VPN) where payload-based DPI fails.\n• Evaluates 15s and 30s flow windows with normalized confusion matrices, feature importance rankings, learning curves, and ROC-AUC visualizations.",
    category: "NETWORKING",
    readTime: 12,
    publishedAt: "Dec 7, 2025",
    imageUrl: `${RAW_GH}/IDS-for-Encrypted-Traffic-with-ML-Encrypted-IDS-/main/encrypted_traffic_classification.png`,
    screenshots: [
      `${RAW_GH}/IDS-for-Encrypted-Traffic-with-ML-Encrypted-IDS-/main/encrypted_traffic_classification.png`,
      `${RAW_GH}/IDS-for-Encrypted-Traffic-with-ML-Encrypted-IDS-/main/ml_project_pipeline.png`,
      `${RAW_GH}/IDS-for-Encrypted-Traffic-with-ML-Encrypted-IDS-/main/04_Source_Code/test_results/visualizations/roc_curves_RandomForest_A1_30s.png`,
    ],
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
