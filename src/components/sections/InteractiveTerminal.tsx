import { useEffect, useRef, useState } from "react";
import { useLocation } from "wouter";
import { Terminal } from "lucide-react";
import { calculateSubnet, defangIOC } from "@/src/lib/security";
import { generateHashClient } from "@/src/lib/utils";
import { EDUCATION, EXPERIENCE, PROFILE, PUBLICATIONS, certifications, projects } from "@/src/lib/data";

interface TerminalLine {
  id: number;
  type: "input" | "output" | "error" | "success";
  content: string;
}

const INITIAL_LINES: TerminalLine[] = [
  {
    id: 1,
    type: "output",
    content: "Interactive portfolio shell ready. Type 'help' to list commands or use a shortcut below.",
  },
];

const QUICK_COMMANDS = ["whoami", "route", "traceroute", "subnet 10.20.0.0/22", "hash hello", "goto tools"];

export function InteractiveTerminal() {
  const [, setLocation] = useLocation();
  const [input, setInput] = useState("");
  const [lines, setLines] = useState<TerminalLine[]>(INITIAL_LINES);
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const idRef = useRef(2);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const navTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (navTimerRef.current !== null) {
        window.clearTimeout(navTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  const append = (type: TerminalLine["type"], content: string) => {
    const id = idRef.current++;
    setLines((prev) => [...prev, { id, type, content }]);
  };

  const execute = async (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    append("input", `bhargav@portfolio:~$ ${trimmed}`);
    setCmdHistory((prev) => [trimmed, ...prev].slice(0, 30));
    setHistoryIdx(-1);
    setInput("");

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const rest = parts.slice(1).join(" ");

    switch (cmd) {
      case "help":
        append(
          "output",
          [
            "Commands:",
            "  whoami              Display operator profile & links",
            "  cat profile.json    Print structured JSON profile",
            "  ls                  List portfolio sections",
            "  projects            Show featured repositories",
            "  experience          List industry internships",
            "  education           Show academic background",
            "  paper               Show ARES Conference publication",
            "  skills              Summarize core domains",
            "  certs               List certifications & training",
            "  hash <text>         Compute real SHA-256 digest",
            "  subnet <cidr>       Calculate IPv4 subnet boundaries",
            "  defang <url|ip>     Defang an indicator for safe sharing",
            "  route               Print reference lab routing table",
            "  traceroute          Walk hops through reference lab topology",
            "  ports               List critical services in catalog",
            "  goto <section>      Navigate: home | projects | tools | skills | blog | contact",
            "  clear               Clear terminal output",
          ].join("\n"),
        );
        break;
      case "whoami":
        append(
          "success",
          [
            `${PROFILE.name} (${PROFILE.handle})`,
            `Role     : ${PROFILE.role}`,
            `Location : ${PROFILE.location}`,
            `Email    : ${PROFILE.email}`,
            `Phone    : ${PROFILE.phone}`,
            `GitHub   : ${PROFILE.github}`,
            `LinkedIn : ${PROFILE.linkedin}`,
          ].join("\n"),
        );
        break;
      case "ls":
        append(
          "output",
          "profile.json   projects/   tools/   skills/   writeups/   contact/",
        );
        break;
      case "cat":
        if (!rest || rest.toLowerCase() === "profile.json") {
          append(
            "output",
            JSON.stringify(
              {
                name: PROFILE.name,
                handle: PROFILE.handle,
                role: PROFILE.role,
                location: PROFILE.location,
                email: PROFILE.email,
                phone: PROFILE.phone,
                education: "M.Tech CSE, IIIT Delhi (2024–2026)",
                focus: [
                  "Cybersecurity & VAPT",
                  "Network Forensics & NDR",
                  "Applied AI/ML & Computer Vision",
                  "Full-Stack Systems Engineering",
                ],
              },
              null,
              2,
            ),
          );
        } else {
          append("error", `cat: ${rest}: file not found`);
        }
        break;
      case "projects":
        append(
          "output",
          projects
            .filter((p) => p.featured)
            .map((p) => `- ${p.title} (${p.period || p.year}) — ${p.category}`)
            .join("\n") + `\nRun 'goto projects' to browse all ${projects.length} projects.`,
        );
        break;
      case "experience":
        append(
          "output",
          EXPERIENCE.map((e) => `- ${e.role} @ ${e.organization} (${e.period})`).join("\n"),
        );
        break;
      case "education":
        append(
          "output",
          EDUCATION.map(
            (ed) => `- ${ed.degree} — ${ed.institution} (${ed.period})${ed.score ? ` · ${ed.score}` : ""}`,
          ).join("\n"),
        );
        break;
      case "paper":
        append(
          "success",
          PUBLICATIONS.map((pub) => `${pub.venue}: "${pub.title}"\n${pub.note}`).join("\n\n"),
        );
        break;
      case "skills":
        append(
          "output",
          [
            "Security : VAPT, Nmap, Burp Suite, Metasploit, Wireshark, Scapy, eBPF/libpcap, YARA",
            "AI / ML  : PyTorch, TensorFlow, OpenCV, MediaPipe, XGBoost, Scikit-learn, DeepSORT",
            "Systems  : Python, TypeScript, C/C++, React/Next.js, FastAPI, Docker, Kubernetes, AWS",
          ].join("\n"),
        );
        break;
      case "certs":
        append(
          "output",
          certifications
            .map(
              (c) =>
                `- ${c.name} (${c.issuer})${c.status === "in-progress" ? " [in progress]" : ""}`,
            )
            .join("\n"),
        );
        break;
      case "hash": {
        if (!rest) {
          append("error", "Usage: hash <text>");
          return;
        }
        try {
          const digest = await generateHashClient(rest, "sha256");
          append("success", `SHA-256: ${digest}`);
        } catch {
          append("error", "Hashing failed in this browser environment.");
        }
        break;
      }
      case "subnet": {
        if (!rest) {
          append("error", "Usage: subnet <ip/prefix>  (e.g. subnet 192.168.1.0/24)");
          return;
        }
        try {
          const s = calculateSubnet(rest);
          append(
            "success",
            `Network: ${s.networkAddress} | Broadcast: ${s.broadcastAddress} | Mask: ${s.subnetMask} | Usable Hosts: ${s.usableHosts.toLocaleString()} (${s.firstHost} – ${s.lastHost})`,
          );
        } catch (err) {
          append("error", err instanceof Error ? err.message : "Invalid CIDR");
        }
        break;
      }
      case "defang":
        if (!rest) {
          append("error", "Usage: defang <url|domain|ip>");
          return;
        }
        append("success", defangIOC(rest));
        break;
      case "route":
        append(
          "output",
          [
            "Destination      Gateway         Genmask          Iface",
            "0.0.0.0          203.0.113.1     0.0.0.0          eth0",
            "10.10.0.0        0.0.0.0         255.255.255.0    dmz0",
            "10.10.10.0       10.10.0.2       255.255.255.0    ids0",
            "10.20.0.0        10.10.0.1       255.255.0.0      vlan20",
            "10.20.4.0        10.20.0.1       255.255.255.0    ml0",
            "10.20.9.0        10.20.0.1       255.255.255.0    sbx0",
          ].join("\n"),
        );
        break;
      case "traceroute":
        append(
          "output",
          [
            "Reference topology path to 10.20.4.12 (AI Triage Cluster):",
            "  1  edge-gw.lab     (203.0.113.1)   Edge Gateway · BGP / TLS 1.3",
            "  2  fw-policy.lab   (10.10.0.2)     Policy Firewall · nftables",
            "  3  core-sw.lab     (10.20.0.1)     Core Switch · 802.1Q / mTLS",
            "  4  ml-triage.lab   (10.20.4.12)    AI Triage Cluster · gRPC",
          ].join("\n"),
        );
        break;
      case "ports":
        append(
          "output",
          [
            "High-risk cataloged ports (run /tools for full lookup & localhost probe):",
            "  23/TCP     Telnet         critical   Migrate to SSH (22)",
            "  445/TCP    SMB            critical   Never expose to internet",
            "  2375/TCP   Docker API     critical   Use mTLS (2376) or Unix socket",
            "  3389/TCP   RDP            critical   Require VPN/ZTNA + NLA + MFA",
            "  6379/TCP   Redis          critical   Bind loopback + ACL auth",
            "  9200/TCP   Elasticsearch  critical   Enable TLS + auth",
          ].join("\n"),
        );
        break;
      case "goto": {
        const routes: Record<string, string> = {
          home: "/",
          projects: "/projects",
          tools: "/tools",
          skills: "/skills",
          blog: "/blog",
          writeups: "/blog",
          contact: "/contact",
        };
        const target = routes[rest.toLowerCase()];
        if (target) {
          append("success", `Navigating to ${target}`);
          if (navTimerRef.current !== null) window.clearTimeout(navTimerRef.current);
          navTimerRef.current = window.setTimeout(() => {
            navTimerRef.current = null;
            setLocation(target);
          }, 160);
        } else {
          append("error", "Usage: goto <home|projects|tools|skills|blog|contact>");
        }
        break;
      }
      case "clear":
        setLines([]);
        break;
      default:
        append("error", `Command not found: ${cmd}. Type 'help' for available commands.`);
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      void execute(input);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (cmdHistory.length > 0 && historyIdx < cmdHistory.length - 1) {
        const next = historyIdx + 1;
        setHistoryIdx(next);
        setInput(cmdHistory[next]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIdx > 0) {
        const next = historyIdx - 1;
        setHistoryIdx(next);
        setInput(cmdHistory[next]);
      } else {
        setHistoryIdx(-1);
        setInput("");
      }
    }
  };

  return (
    <div
      className="surface-panel rounded-2xl overflow-hidden"
      onClick={() => inputRef.current?.focus()}
    >
      <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3 bg-[#0b111b]">
        <div className="flex items-center gap-2.5">
          <Terminal className="h-4 w-4 text-emerald-400" aria-hidden="true" />
          <span className="font-mono text-xs text-slate-300">bhargav@portfolio: ~</span>
        </div>
        <span className="text-xs text-slate-500">Interactive Shell</span>
      </div>

      <div
        ref={scrollRef}
        className="px-5 py-4 font-mono text-xs sm:text-[13px] space-y-2.5 max-h-64 overflow-y-auto bg-[#080d14]"
      >
        {lines.map((line) => (
          <pre
            key={line.id}
            className={`whitespace-pre-wrap break-words font-mono leading-relaxed ${
              line.type === "input"
                ? "text-emerald-300"
                : line.type === "error"
                ? "text-rose-400"
                : line.type === "success"
                ? "text-slate-100"
                : "text-slate-400"
            }`}
          >
            {line.content}
          </pre>
        ))}

        <div className="flex items-center gap-2 pt-1">
          <label htmlFor="portfolio-terminal-input" className="text-emerald-400 shrink-0 select-none">
            $
          </label>
          <input
            id="portfolio-terminal-input"
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Type help, hash hello, subnet 10.0.0.0/24, or goto tools..."
            aria-label="Interactive portfolio terminal command"
            autoComplete="off"
            spellCheck={false}
            className="w-full bg-transparent text-slate-100 placeholder-slate-500 focus:outline-none font-mono text-xs sm:text-[13px]"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 border-t border-slate-800 px-5 py-3 bg-[#0b111b]">
        <span className="text-xs text-slate-500 mr-1">Try:</span>
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              void execute(cmd);
            }}
            className="rounded-md border border-slate-700/80 bg-[#121a27] px-2.5 py-1 font-mono text-xs text-slate-300 hover:border-emerald-500/50 hover:text-emerald-300 transition-colors whitespace-nowrap"
          >
            {cmd}
          </button>
        ))}
      </div>
    </div>
  );
}
