import { Project, BlogPost, Skill, Certification } from "./types";

export const projects: Project[] = [
  {
    id: "vulnscanner-pro",
    title: "VulnScanner Pro",
    description: "Automated web application security scanner that detects SQLi, XSS, CSRF, and other common vulnerabilities using Python and custom payloads.",
    category: "security",
    technologies: ["Python", "Requests", "BeautifulSoup"],
    githubUrl: "https://github.com/example/vulnscanner-pro",
    demoUrl: "https://vulnscanner-demo.com",
    stars: 47,
    featured: true
  },
  {
    id: "nettracker",
    title: "NetTracker",
    description: "Real-time network packet analyzer with interactive visualization dashboard. Built with React frontend and Python backend using Scapy.",
    category: "networking",
    technologies: ["React", "Python", "Scapy", "D3.js"],
    githubUrl: "https://github.com/example/nettracker",
    demoUrl: "https://nettracker-demo.com",
    stars: 32,
    featured: true
  },
  {
    id: "phishguard-ai",
    title: "PhishGuard AI",
    description: "Machine learning model that detects phishing URLs with 97% accuracy using natural language processing and feature engineering.",
    category: "ai-ml",
    technologies: ["TensorFlow", "scikit-learn", "Flask"],
    githubUrl: "https://github.com/example/phishguard-ai",
    demoUrl: "https://phishguard-api.com",
    stars: 89,
    featured: true
  },
  {
    id: "cyberthreat-analytics",
    title: "CyberThreat Analytics",
    description: "Interactive dashboard analyzing global cybersecurity threats using pandas, plotly, and real-time threat intelligence feeds.",
    category: "data-science",
    technologies: ["Pandas", "Plotly", "Streamlit"],
    githubUrl: "https://github.com/example/cyberthreat-analytics",
    demoUrl: "https://cyberthreat-dashboard.com",
    stars: 56,
    featured: false
  },
  {
    id: "cryptobreaker",
    title: "CryptoBreaker",
    description: "Multi-threaded hash cracking tool supporting MD5, SHA1, SHA256 with custom wordlists and rainbow tables.",
    category: "security",
    technologies: ["Python", "Hashlib", "Threading"],
    githubUrl: "https://github.com/example/cryptobreaker",
    stars: 73,
    featured: false
  },
  {
    id: "shellcraft",
    title: "ShellCraft",
    description: "Custom shell implementation with built-in security commands, process management, and privilege escalation detection.",
    category: "systems",
    technologies: ["C", "Linux", "System Calls"],
    githubUrl: "https://github.com/example/shellcraft",
    stars: 28,
    featured: false
  }
];

export const blogPosts: BlogPost[] = [
  {
    id: "htb-unified-walkthrough",
    title: "HackTheBox: Unified Walkthrough",
    excerpt: "Complete step-by-step walkthrough of the Unified machine on HackTheBox, covering UniFi network controller exploitation and privilege escalation techniques.",
    content: "Full walkthrough content here...",
    category: "CTF WRITEUP",
    readTime: 8,
    publishedAt: "Dec 15, 2024",
    imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200"
  },
  {
    id: "ai-powered-ids",
    title: "Building an AI-Powered IDS with Python",
    excerpt: "Learn how to create an intelligent intrusion detection system using machine learning algorithms to identify network anomalies and potential threats.",
    content: "Full article content here...",
    category: "AI/ML",
    readTime: 12,
    publishedAt: "Dec 10, 2024",
    imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200"
  },
  {
    id: "wireshark-techniques",
    title: "Advanced Wireshark Techniques for Pentesting",
    excerpt: "Master advanced Wireshark filtering, packet analysis, and network forensics techniques essential for penetration testing and incident response.",
    content: "Full article content here...",
    category: "NETWORKING",
    readTime: 15,
    publishedAt: "Dec 5, 2024",
    imageUrl: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200"
  },
  {
    id: "first-bug-bounty",
    title: "My First $5,000 Bug Bounty: SSRF to RCE",
    excerpt: "Detailed writeup of how I discovered and exploited a Server-Side Request Forgery vulnerability that led to Remote Code Execution, earning my biggest bounty.",
    content: "Full writeup content here...",
    category: "BUG BOUNTY",
    readTime: 10,
    publishedAt: "Nov 28, 2024",
    imageUrl: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200"
  },
  {
    id: "cyber-threats-python",
    title: "Analyzing Global Cyber Threats with Python",
    excerpt: "Using pandas, matplotlib, and threat intelligence APIs to analyze and visualize global cybersecurity trends and attack patterns.",
    content: "Full analysis content here...",
    category: "DATA SCIENCE",
    readTime: 11,
    publishedAt: "Nov 20, 2024",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200"
  },
  {
    id: "linux-privesc",
    title: "Linux Privilege Escalation Techniques",
    excerpt: "Comprehensive guide to Linux privilege escalation methods, from basic SUID binaries to advanced kernel exploits and container escapes.",
    content: "Full guide content here...",
    category: "LINUX",
    readTime: 18,
    publishedAt: "Nov 15, 2024",
    imageUrl: "https://images.unsplash.com/photo-1629654297299-c8506221ca97?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200"
  }
];

export const skills: Skill[] = [
  { name: "Python", level: 90, category: "programming" },
  { name: "JavaScript", level: 85, category: "programming" },
  { name: "Bash/Shell", level: 80, category: "programming" },
  { name: "C/C++", level: 70, category: "programming" },
  { name: "Burp Suite", level: 95, category: "security" },
  { name: "Metasploit", level: 88, category: "security" },
  { name: "Nmap", level: 92, category: "security" },
  { name: "Wireshark", level: 90, category: "security" },
  { name: "TensorFlow", level: 82, category: "ai-ml" },
  { name: "PyTorch", level: 75, category: "ai-ml" },
  { name: "scikit-learn", level: 88, category: "ai-ml" },
  { name: "Pandas", level: 90, category: "ai-ml" }
];

export const certifications: Certification[] = [
  {
    name: "CompTIA Security+",
    issuer: "CompTIA",
    status: "completed",
    validUntil: "2026"
  },
  {
    name: "CEH (Certified Ethical Hacker)",
    issuer: "EC-Council",
    status: "completed"
  },
  {
    name: "OSCP",
    issuer: "Offensive Security",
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
