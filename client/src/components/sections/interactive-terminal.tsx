import { useState, useRef, useEffect } from "react";
import { useLocation } from "wouter";

interface TerminalLine {
  id: number;
  type: "input" | "output" | "error" | "success";
  content: string;
}

const QUICK_COMMANDS = ["whoami", "cat profile.json", "skills", "goto tools", "help"];

const InteractiveTerminal = () => {
  const [, setLocation] = useLocation();
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<TerminalLine[]>([
    {
      id: 1,
      type: "success",
      content: "BHARGAV15008 // SECURE SHELL v4.2.0 — Session encrypted (AES-256-GCM)",
    },
    {
      id: 2,
      type: "output",
      content: "Type 'help' or click a command chip below to interact with the system.",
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
            "  whoami           - Display operator identity & social handles",
            "  cat profile.json - Print structured cybersecurity profile",
            "  skills           - List offensive security & AI/ML capabilities",
            "  projects         - Show featured security & AI repositories",
            "  goto <route>     - Navigate to: home | projects | tools | skills | blog | contact",
            "  clear            - Clear terminal buffer",
          ].join("\n"),
        });
        break;

      case "whoami":
        newLines.push({
          id: nextId + 1,
          type: "success",
          content: [
            "Operator : Bhargav Jani (alias: BHARGAV15008)",
            "Role     : Cybersecurity Specialist | Ethical Hacker | AI/ML Engineer",
            "GitHub   : https://github.com/BHARGAV15008",
            "LinkedIn : https://www.linkedin.com/in/bhargav-jani-77334319b",
            "Status   : [ACTIVE] Accepting security audits & AI engineering collaborations",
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
                clearance: "ROOT // ETHICAL_HACKER",
                github: "github.com/BHARGAV15008",
                linkedin: "linkedin.com/in/bhargav-jani-77334319b",
                focus: ["Penetration Testing", "Threat Intel", "Adversarial AI", "Exploit Dev"],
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
            "[OFFENSIVE] Burp Suite, Metasploit, Nmap, Ghidra, YARA, BloodHound\n[AI / ML]   PyTorch, TensorFlow, Transformers, Scikit-Learn\n[SYSTEMS]   Python, Rust, C/C++, TypeScript, Go, Linux Kernel, Docker/K8s",
        });
        break;

      case "projects":
        newLines.push({
          id: nextId + 1,
          type: "output",
          content:
            "• VulnScanner Pro       (ML-enhanced web vulnerability scanner)\n• NetTracker AI         (Real-time packet inspection & threat detection)\n• PhishGuard AI         (99.2% accuracy deep-learning phishing defense)\n• ShellCraft Framework  (eBPF + YARA security shell)\nRun 'goto projects' to inspect all repositories.",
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
          content: "profile.json   projects/   security-tools/   skills.md   writeups/   contact.sh",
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
            root@bhargav15008: ~/portfolio
          </span>
        </div>
        <span className="font-mono text-[11px] text-matrix-green flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-matrix-green animate-pulse"></span>
          SSH_CONNECTED
        </span>
      </div>

      {/* Terminal Output */}
      <div
        ref={scrollRef}
        className="p-4 font-mono text-xs sm:text-sm space-y-2 max-h-60 overflow-y-auto"
      >
        {history.map((line) => (
          <pre
            key={line.id}
            className={`whitespace-pre-wrap break-words font-mono ${
              line.type === "input"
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
            placeholder="type a command (e.g. help, whoami, goto tools)..."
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
