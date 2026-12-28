import { Project, BlogPost, Skill, Certification } from "./types";

export const projects: Project[] = [
  {
    id: "vulnscanner-pro",
    title: "VulnScanner Pro",
    description: "Advanced automated web application security scanner that detects SQLi, XSS, CSRF, XXE, SSRF, and 50+ other vulnerabilities using machine learning-enhanced detection algorithms.",
    category: "security",
    technologies: ["Python", "TensorFlow", "Selenium", "BeautifulSoup", "Nmap", "SQLmap"],
    githubUrl: "https://github.com/BHARGAV15008/vulnscanner-pro",
    demoUrl: "https://vulnscanner-demo.com",
    stars: 247,
    featured: true
  },
  {
    id: "nettracker",
    title: "NetTracker AI",
    description: "Advanced network traffic analyzer with AI-powered threat detection, real-time packet inspection, and automated incident response capabilities.",
    category: "networking",
    technologies: ["React", "Python", "Scapy", "TensorFlow", "Redis", "Docker"],
    githubUrl: "https://github.com/BHARGAV15008/nettracker",
    demoUrl: "https://nettracker-demo.com",
    stars: 189,
    featured: true
  },
  {
    id: "phishguard-ai",
    title: "PhishGuard AI Enterprise",
    description: "Enterprise-grade phishing detection system with 99.2% accuracy using deep learning, URL analysis, and real-time threat intelligence integration.",
    category: "ai-ml",
    technologies: ["PyTorch", "BERT", "FastAPI", "Redis", "Elasticsearch", "Kubernetes"],
    githubUrl: "https://github.com/BHARGAV15008/phishguard-ai",
    demoUrl: "https://phishguard-api.com",
    stars: 456,
    featured: true
  },
  {
    id: "cyberthreat-analytics",
    title: "CyberThreat Intelligence Platform",
    description: "Real-time threat intelligence platform analyzing 10M+ IoCs daily with predictive analytics and automated threat hunting capabilities.",
    category: "data-science",
    technologies: ["Python", "Apache Kafka", "ClickHouse", "React", "D3.js", "TensorFlow"],
    githubUrl: "https://github.com/BHARGAV15008/cyberthreat-analytics",
    demoUrl: "https://cyberthreat-dashboard.com",
    stars: 312,
    featured: true
  },
  {
    id: "cryptobreaker",
    title: "CryptoBreaker GPU",
    description: "High-performance GPU-accelerated hash cracking framework supporting 15+ algorithms with distributed computing and rainbow table optimization.",
    category: "security",
    technologies: ["CUDA", "Python", "OpenCL", "Redis", "MongoDB"],
    githubUrl: "https://github.com/BHARGAV15008/cryptobreaker",
    stars: 178,
    featured: false
  },
  {
    id: "shellcraft",
    title: "ShellCraft Security Framework",
    description: "Advanced security-focused shell with built-in YARA scanning, behavioral analysis, sandboxing, and real-time threat detection.",
    category: "systems",
    technologies: ["C++", "Rust", "YARA", "eBPF", "Linux Kernel"],
    githubUrl: "https://github.com/BHARGAV15008/shellcraft",
    stars: 134,
    featured: false
  },
  {
    id: "malware-classifier",
    title: "DeepMalware Classifier",
    description: "Deep learning-based malware detection system using CNN and static/dynamic analysis with 98.7% detection rate across 50+ malware families.",
    category: "ai-ml",
    technologies: ["PyTorch", "Cuckoo Sandbox", "YARA", "Docker", "PostgreSQL"],
    githubUrl: "https://github.com/BHARGAV15008/malware-classifier",
    stars: 267,
    featured: true
  },
  {
    id: "blockchain-forensics",
    title: "BlockchainForensics Suite",
    description: "Advanced cryptocurrency transaction analysis and forensics platform for law enforcement and compliance teams.",
    category: "security",
    technologies: ["Python", "Neo4j", "React", "Bitcoin Core", "Ethereum"],
    githubUrl: "https://github.com/BHARGAV15008/blockchain-forensics",
    stars: 198,
    featured: false
  },
  {
    id: "honeypot-network",
    title: "Intelligent Honeypot Network",
    description: "Distributed honeypot system with machine learning-based attack classification and automated threat intelligence generation.",
    category: "networking",
    technologies: ["Python", "Docker", "ELK Stack", "Suricata", "Zeek"],
    githubUrl: "https://github.com/BHARGAV15008/honeypot-network",
    stars: 145,
    featured: false
  },
  {
    id: "quantum-crypto",
    title: "Quantum-Resistant Crypto Library",
    description: "Post-quantum cryptography implementation with lattice-based algorithms and performance optimization for embedded systems.",
    category: "security",
    technologies: ["C", "Assembly", "NIST PQC", "OpenSSL", "ARM"],
    githubUrl: "https://github.com/BHARGAV15008/quantum-crypto",
    stars: 89,
    featured: false
  }
];

export const blogPosts: BlogPost[] = [
  {
    id: "htb-unified-walkthrough",
    title: "HackTheBox: Unified Advanced Exploitation",
    excerpt: "Deep dive into UniFi network controller zero-day exploitation, custom payload development, and advanced persistence techniques used in real APT campaigns.",
    content: "Full walkthrough content here...",
    category: "CTF WRITEUP",
    readTime: 12,
    publishedAt: "Dec 15, 2024",
    imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200"
  },
  {
    id: "ai-powered-ids",
    title: "Enterprise AI-Powered SIEM Architecture",
    excerpt: "Building a scalable AI-powered Security Information and Event Management system using transformer models, behavioral analytics, and threat hunting automation.",
    content: "Full article content here...",
    category: "AI/ML",
    readTime: 18,
    publishedAt: "Dec 10, 2024",
    imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200"
  },
  {
    id: "advanced-threat-hunting",
    title: "Advanced Threat Hunting with Sigma Rules",
    excerpt: "Master advanced threat hunting methodologies using Sigma rules, YARA signatures, and behavioral analytics to detect sophisticated APT campaigns.",
    content: "Full article content here...",
    category: "THREAT HUNTING",
    readTime: 20,
    publishedAt: "Dec 8, 2024",
    imageUrl: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200"
  },
  {
    id: "zero-day-research",
    title: "Zero-Day Research: Finding RCE in Enterprise Software",
    excerpt: "Complete methodology for discovering zero-day vulnerabilities in enterprise applications, from fuzzing to exploitation and responsible disclosure.",
    content: "Full writeup content here...",
    category: "VULNERABILITY RESEARCH",
    readTime: 25,
    publishedAt: "Dec 5, 2024",
    imageUrl: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200"
  },
  {
    id: "malware-analysis-deep-dive",
    title: "Advanced Malware Analysis: Unpacking APT29",
    excerpt: "Reverse engineering analysis of APT29 malware samples using IDA Pro, x64dbg, and custom unpacking techniques for advanced persistent threats.",
    content: "Full analysis content here...",
    category: "MALWARE ANALYSIS",
    readTime: 22,
    publishedAt: "Nov 28, 2024",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200"
  },
  {
    id: "container-security",
    title: "Kubernetes Security: Container Breakouts & Defense",
    excerpt: "Advanced container security research covering privilege escalation, namespace escapes, and implementing zero-trust container architectures.",
    content: "Full guide content here...",
    category: "CONTAINER SECURITY",
    readTime: 16,
    publishedAt: "Nov 20, 2024",
    imageUrl: "https://images.unsplash.com/photo-1629654297299-c8506221ca97?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200"
  },
  {
    id: "quantum-crypto-attacks",
    title: "Post-Quantum Cryptography: Breaking RSA with Shor's Algorithm",
    excerpt: "Implementing quantum algorithms for cryptographic attacks and defending against quantum computer threats using lattice-based cryptography.",
    content: "Full research content here...",
    category: "QUANTUM SECURITY",
    readTime: 28,
    publishedAt: "Nov 15, 2024",
    imageUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200"
  },
  {
    id: "ai-adversarial-attacks",
    title: "Adversarial AI: Attacking Machine Learning Models",
    excerpt: "Research on adversarial attacks against AI systems, model poisoning, and defensive techniques for securing machine learning in production.",
    content: "Full research content here...",
    category: "AI SECURITY",
    readTime: 19,
    publishedAt: "Nov 10, 2024",
    imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200"
  }
];

export const skills: Skill[] = [
  { name: "Python", level: 95, category: "programming" },
  { name: "JavaScript/TypeScript", level: 90, category: "programming" },
  { name: "Rust", level: 85, category: "programming" },
  { name: "C/C++", level: 88, category: "programming" },
  { name: "Go", level: 82, category: "programming" },
  { name: "Assembly (x86/ARM)", level: 78, category: "programming" },
  { name: "Bash/PowerShell", level: 92, category: "programming" },
  { name: "Burp Suite Professional", level: 98, category: "security" },
  { name: "Metasploit Framework", level: 95, category: "security" },
  { name: "IDA Pro/Ghidra", level: 90, category: "security" },
  { name: "Nmap/Masscan", level: 96, category: "security" },
  { name: "Wireshark/tcpdump", level: 94, category: "security" },
  { name: "YARA/Sigma Rules", level: 87, category: "security" },
  { name: "Cobalt Strike", level: 85, category: "security" },
  { name: "BloodHound/SharpHound", level: 89, category: "security" },
  { name: "TensorFlow/Keras", level: 88, category: "ai-ml" },
  { name: "PyTorch", level: 85, category: "ai-ml" },
  { name: "Transformers/BERT", level: 82, category: "ai-ml" },
  { name: "scikit-learn", level: 92, category: "ai-ml" },
  { name: "Pandas/NumPy", level: 95, category: "ai-ml" },
  { name: "OpenCV", level: 80, category: "ai-ml" },
  { name: "Kubernetes", level: 85, category: "tools" },
  { name: "Docker", level: 92, category: "tools" },
  { name: "AWS/Azure/GCP", level: 88, category: "tools" },
  { name: "Terraform", level: 83, category: "tools" },
  { name: "Ansible", level: 80, category: "tools" },
  { name: "ELK Stack", level: 87, category: "tools" },
  { name: "Splunk", level: 84, category: "tools" },
  { name: "MITRE ATT&CK", level: 93, category: "tools" }
];

export const certifications: Certification[] = [
  {
    name: "OSCP (Offensive Security Certified Professional)",
    issuer: "Offensive Security",
    status: "completed",
    validUntil: "2026"
  },
  {
    name: "OSCE (Offensive Security Certified Expert)",
    issuer: "Offensive Security",
    status: "completed",
    validUntil: "2025"
  },
  {
    name: "CISSP (Certified Information Systems Security Professional)",
    issuer: "ISC2",
    status: "completed",
    validUntil: "2027"
  },
  {
    name: "GCIH (GIAC Certified Incident Handler)",
    issuer: "SANS Institute",
    status: "completed",
    validUntil: "2026"
  },
  {
    name: "GPEN (GIAC Penetration Tester)",
    issuer: "SANS Institute",
    status: "completed",
    validUntil: "2025"
  },
  {
    name: "GREM (GIAC Reverse Engineering Malware)",
    issuer: "SANS Institute",
    status: "completed",
    validUntil: "2026"
  },
  {
    name: "CEH Master",
    issuer: "EC-Council",
    status: "completed"
  },
  {
    name: "AWS Certified Security - Specialty",
    issuer: "Amazon Web Services",
    status: "completed",
    validUntil: "2025"
  },
  {
    name: "OSEE (Offensive Security Exploitation Expert)",
    issuer: "Offensive Security",
    status: "in-progress"
  },
  {
    name: "CISSP Concentrations: Architecture & Engineering",
    issuer: "ISC2",
    status: "in-progress"
  }
];

export const techStack = [
  { name: "Python", icon: "fab fa-python", color: "text-blue-400" },
  { name: "JavaScript", icon: "fab fa-js-square", color: "text-yellow-400" },
  { name: "React", icon: "fab fa-react", color: "text-cyan-400" },
  { name: "TensorFlow", icon: "fas fa-brain", color: "text-purple-400" },
  { name: "Kali Linux", icon: "fab fa-linux", color: "text-slate-300" },
  { name: "Burp Suite", icon: "fas fa-shield-alt", color: "text-red-400" },
  { name: "Wireshark", icon: "fas fa-network-wired", color: "text-green-400" },
  { name: "PostgreSQL", icon: "fas fa-database", color: "text-orange-400" }
];
