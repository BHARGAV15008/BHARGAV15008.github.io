import { useState, useRef, useEffect } from "react";
import { useLocation } from "wouter";

interface TerminalLine {
  id: number;
  type: "input" | "output" | "error" | "success";
  content: string;
}

const QUICK_COMMANDS = ["whoami", "ifconfig", "ss", "experience", "paper", "goto tools", "help"];

const InteractiveTerminal = () => {
  const [, setLocation] = useLocation();
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<TerminalLine[]>([
    {
      id: 1,
      type: "success",
      content: "BHARGAV15008 // NET-SEC SHELL v4.2.0 — WireGuard wg0 UP | eBPF/AF_PACKET READY",
    },
    {
      id: 2,
      type: "output",
      content: "Type 'help' or click a command chip below to inspect network, profile, or navigate.",
    },
  ]);
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const executeCommand = (rawCmd: string) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;

    const nextId = Date.now() + Math.random();
    const newLines: TerminalLine[] = [
      { id: nextId, type: "input", content: `root@bhargav15008:~# ${trimmed}` },
    ];

    const parts = trimmed.toLowerCase().split(/\s+/);
    const cmd = parts[0];
    const arg = parts[1];

    switch (cmd) {
      case "help":
        newLines.push({
          id: nextId + 1,
          type: "output",
          content: [
            "Available commands:",
            "  whoami           - Operator identity, IIIT Delhi M.Tech & handles",
            "  ifconfig         - Show network interfaces (eth0, wg0 WireGuard, tun0)",
            "  ss | netstat     - Show active listening sockets & telemetry ports",
            "  ping <host>      - Simulate ICMP echo probe with RTT",
            "  experience       - List CFSS, C-DAC Noida, Scaledge & InfoLabz internships",
            "  education        - Show IIIT Delhi (M.Tech) & MBIT (B.E.) credentials",
            "  paper            - ARES Conference cryptojacking research paper",
            "  cat profile.json - Print structured JSON profile",
            "  skills           - List Networking, Cybersecurity & AI/ML stack",
            "  projects         - Show flagship SOC, NDR, NetSpectre & AI systems",
            "  goto <route>     - Navigate: home | projects | tools | skills | blog | contact",
            "  clear            - Clear terminal buffer",
          ].join("\n"),
        });
        break;

      case "whoami":
        newLines.push({
          id: nextId + 1,
          type: "success",
          content: [
            "Operator  : Bhargav Jani (alias: BHARGAV15008)",
            "Education : M.Tech CSE @ IIIT Delhi (2024–2026) | B.E. CSE @ MBIT (CGPA 8.2)",
            "Role      : Cybersecurity Specialist | Network Security Engineer | AI/ML Engineer",
            "Location  : New Delhi, India",
            "Email     : bhargav24115@iiitd.ac.in",
            "GitHub    : https://github.com/BHARGAV15008",
            "LinkedIn  : https://www.linkedin.com/in/bhargav-jani-77334319b",
          ].join("\n"),
        });
        break;

      case "ifconfig":
      case "ip":
        newLines.push({
          id: nextId + 1,
          type: "output",
          content: [
            "eth0: flags=4163<UP,BROADCAST,RUNNING,MULTICAST>  mtu 1500",
            "      inet 10.42.0.15  netmask 255.255.255.0  broadcast 10.42.0.255",
            "      RX packets 9,452,180  bytes 12.8 GB (AF_PACKET + eBPF hook active)",
            "wg0:  flags=209<UP,POINTOPOINT,RUNNING,NOARP>  mtu 1420  [WireGuard]",
            "      inet 172.16.88.2/24  peer: iiitd-sec-gw  handshake: 12s ago",
            "lo:   flags=73<UP,LOOPBACK,RUNNING>  mtu 65536  inet 127.0.0.1",
          ].join("\n"),
        });
        break;

      case "ss":
      case "netstat":
        newLines.push({
          id: nextId + 1,
          type: "output",
          content: [
            "Netid  State   Local Address:Port   Process",
            "tcp    LISTEN  0.0.0.0:22           sshd (Ed25519 + TOTP MFA)",
            "tcp    LISTEN  0.0.0.0:443          nginx (TLS 1.3 / PQC ML-KEM)",
            "tcp    LISTEN  127.0.0.1:5000       node (Portfolio API / Express)",
            "tcp    LISTEN  127.0.0.1:8000       uvicorn (FastAPI NDR / NetSpectre)",
            "tcp    LISTEN  127.0.0.1:9092       kafka (Telemetry Stream)",
          ].join("\n"),
        });
        break;

      case "ping": {
        const target = arg || "github.com";
        newLines.push({
          id: nextId + 1,
          type: "success",
          content: [
            `PING ${target} (140.82.121.4) 56(84) bytes of data.`,
            `64 bytes from ${target}: icmp_seq=1 ttl=56 time=11.4 ms`,
            `64 bytes from ${target}: icmp_seq=2 ttl=56 time=10.9 ms`,
            `64 bytes from ${target}: icmp_seq=3 ttl=56 time=11.2 ms`,
            `--- ${target} ping statistics --- 3 packets transmitted, 3 received, 0% loss`,
          ].join("\n"),
        });
        break;
      }

      case "experience":
        newLines.push({
          id: nextId + 1,
          type: "output",
          content: [
            "• CFSS Global Cybersecurity Intern (Feb 2026 – May 2026)",
            "  6 security simulation toolkits, LaTeX CVSS 3.1 audit reports, -40% FP anomaly engine",
            "• C-DAC Noida — Ethical Hacking & VAPT Intern (Nov 2024 – Dec 2024)",
            "  Identified 50+ web/network vulnerabilities (SQLi, XSS, CSRF) w/ Metasploit, Nmap, Burp, Wireshark",
            "• Scaledge Technology — AI/ML Intern (Feb 2023 – Oct 2023)",
            "  95% CV accuracy, 30+ FPS DeepSORT tracking, AWS EC2 + K8s serving 1,000+ users",
            "• InfoLabz — AI/ML Intern (Mar 2022 – Apr 2022)",
            "  88% classification accuracy across high-dimensional datasets",
          ].join("\n"),
        });
        break;

      case "education":
        newLines.push({
          id: nextId + 1,
          type: "output",
          content: [
            "• IIIT Delhi — M.Tech. in Computer Science & Engineering (2024 – 2026 | CGPA: 7.77)",
            "  Coursework: Network & System Security, Cryptography, ML, Networks for AI/ML Systems",
            "• MBIT, Anand — B.E. in Computer Science & Engineering (2019 – 2023 | CGPA: 8.2)",
          ].join("\n"),
        });
        break;

      case "paper":
        newLines.push({
          id: nextId + 1,
          type: "success",
          content: [
            "[ARES Conference — Accepted & Passed]",
            "Title: 'Detecting Pool-Based Cryptocurrency Mining under Anonymity Preserving Tool'",
            "Metrics: 9.45M+ packets, 100% Accuracy / 1.0000 ROC-AUC (PCAP), 85%+ FP reduction",
          ].join("\n"),
        });
        break;

      case "cat":
        if (arg === "profile.json" || !arg) {
          newLines.push({
            id: nextId + 1,
            type: "output",
            content: JSON.stringify(
              {
                name: "Bhargav Jani",
                handle: "BHARGAV15008",
                degree: "M.Tech CSE @ IIIT Delhi",
                location: "New Delhi, India",
                email: "bhargav24115@iiitd.ac.in",
                github: "github.com/BHARGAV15008",
                linkedin: "linkedin.com/in/bhargav-jani-77334319b",
                focus: ["VAPT", "Network Forensics (eBPF/JA4)", "Encrypted Traffic NDR", "AI/ML & ZKP"],
              },
              null,
              2
            ),
          });
        } else {
          newLines.push({
            id: nextId + 1,
            type: "error",
            content: `cat: ${arg}: No such file in /root`,
          });
        }
        break;

      case "skills":
        newLines.push({
          id: nextId + 1,
          type: "output",
          content:
            "[NETWORKING] TCP/IP, BGP, WireGuard/OpenVPN, eBPF/AF_PACKET, Scapy, Wireshark, JA3/JA4, NetFlow/IPFIX\n[SECURITY]   VAPT, Metasploit, Nmap, Burp Suite, Argus, ElasticSearch, YARA, AES-256-GCM, ZKP\n[AI / ML]    PyTorch, TensorFlow, XGBoost, DeepSORT, MediaPipe, SHAP, ONNX Runtime\n[SYSTEMS]    Python, C/C++, TypeScript, React/Next.js, FastAPI, Docker/K8s, AWS EC2/IAM",
        });
        break;

      case "projects":
        newLines.push({
          id: nextId + 1,
          type: "output",
          content:
            "• Hidden Shadow SOC   (Next.js 16 + FastAPI + Tauri v2 + eBPF/libpcap, 398 tests)\n• EncryptedTraffic NDR (PyTorch CNN-BiLSTM-Attention + JA4 + PQC/HNDL + Kafka/Redis)\n• NetSpectre           (AF_PACKET + psutil process fusion + SQLite FTS5 + CyberChef)\n• Cryptojacking Thesis (tshark KS-Test 9.45M+ pkts + 25GB XGBoost flow pipeline)\n• AURA & Dhiyami       (50/210+ agent swarms, BM25 RAG, MediaPipe biometrics)\n• SecureConnect        (Zero-Trust PBKDF2 + AES-256-GCM E2EE vault & MV3 extension)\nRun 'goto projects' to explore all repositories.",
        });
        break;

      case "goto": {
        const routes: Record<string, string> = {
          home: "/",
          projects: "/projects",
          tools: "/tools",
          skills: "/skills",
          blog: "/blog",
          contact: "/contact",
        };
        if (arg && routes[arg]) {
          newLines.push({
            id: nextId + 1,
            type: "success",
            content: `Routing to ${routes[arg]}...`,
          });
          setTimeout(() => setLocation(routes[arg]), 250);
        } else {
          newLines.push({
            id: nextId + 1,
            type: "error",
            content: "Usage: goto <home|projects|tools|skills|blog|contact>",
          });
        }
        break;
      }

      case "ls":
        newLines.push({
          id: nextId + 1,
          type: "output",
          content: "profile.json   projects/   security-tools/   skills.md   ares_paper.pdf   contact.sh",
        });
        break;

      case "clear":
        setHistory([]);
        setInput("");
        return;

      default:
        newLines.push({
          id: nextId + 1,
          type: "error",
          content: `bash: ${cmd}: command not found. Type 'help' for available commands.`,
        });
    }

    setHistory((prev) => [...prev, ...newLines]);
    setCmdHistory((prev) => [trimmed, ...prev]);
    setHistoryIndex(-1);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      executeCommand(input);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (cmdHistory.length > 0 && historyIndex < cmdHistory.length - 1) {
        const nextIdx = historyIndex + 1;
        setHistoryIndex(nextIdx);
        setInput(cmdHistory[nextIdx]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex > 0) {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInput(cmdHistory[nextIdx]);
      } else {
        setHistoryIndex(-1);
        setInput("");
      }
    }
  };

  return (
    <div
      className="mt-10 max-w-3xl mx-auto text-left bg-cyber-darker/90 border border-matrix-green/40 rounded-xl shadow-[0_0_30px_rgba(0,255,65,0.12)] overflow-hidden backdrop-blur-md"
      onClick={() => inputRef.current?.focus()}
    >
      {/* Terminal Window Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-cyber-dark border-b border-slate-800">
        <div className="flex items-center space-x-2">
          <span className="w-3 h-3 rounded-full bg-red-500/80"></span>
          <span className="w-3 h-3 rounded-full bg-yellow-500/80"></span>
          <span className="w-3 h-3 rounded-full bg-matrix-green/80"></span>
          <span className="ml-3 font-mono text-xs text-slate-400">
            root@bhargav15008: ~/net-sec-lab
          </span>
        </div>
        <span className="font-mono text-[11px] text-matrix-green flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-matrix-green animate-pulse"></span>
          WG0_TUNNEL_UP
        </span>
      </div>

      {/* Terminal Output */}
      <div
        ref={scrollRef}
        className="p-4 font-mono text-xs sm:text-sm space-y-2 max-h-64 overflow-y-auto"
      >
        {history.map((line) => (
          <pre
            key={line.id}
            className={`whitespace-pre-wrap break-words font-mono ${line.type === "input"
                ? "text-neon-cyan"
                : line.type === "error"
                  ? "text-red-400"
                  : line.type === "success"
                    ? "text-matrix-green"
                    : "text-slate-300"
              }`}
          >
            {line.content}
          </pre>
        ))}

        {/* Prompt Input */}
        <div className="flex items-center gap-2 pt-1">
          <span className="text-matrix-green shrink-0">root@bhargav15008:~#</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="type a command (e.g. ifconfig, ss, experience, goto tools)..."
            aria-label="Hacker terminal command input"
            className="w-full bg-transparent text-slate-100 placeholder-slate-600 focus:outline-none font-mono text-xs sm:text-sm"
          />
        </div>
      </div>

      {/* Quick Command Chips */}
      <div className="px-4 py-2 bg-cyber-dark/70 border-t border-slate-800/80 flex flex-wrap items-center gap-2">
        <span className="text-[11px] font-mono text-slate-500 mr-1">QUICK_EXEC:</span>
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              executeCommand(cmd);
            }}
            className="px-2.5 py-1 rounded bg-cyber-light/60 hover:bg-matrix-green/20 border border-slate-700 hover:border-matrix-green text-matrix-green font-mono text-[11px] transition-colors"
          >
            $ {cmd}
          </button>
        ))}
      </div>
    </div>
  );
};

export default InteractiveTerminal;
