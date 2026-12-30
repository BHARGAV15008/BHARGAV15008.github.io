import { Link } from "wouter";
import { Github, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "@/src/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#070b11] no-print">
      <div className="mx-auto max-w-6xl px-6 py-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-semibold text-slate-200">{PROFILE.name}</p>
          <p className="mt-1 text-xs text-slate-400">
            © 2026 {PROFILE.name} · {PROFILE.location}
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-400">
          <Link href="/projects" className="hover:text-slate-100 transition-colors whitespace-nowrap">Projects</Link>
          <Link href="/tools" className="hover:text-slate-100 transition-colors whitespace-nowrap">Tools</Link>
          <Link href="/skills" className="hover:text-slate-100 transition-colors whitespace-nowrap">Skills</Link>
          <Link href="/blog" className="hover:text-slate-100 transition-colors whitespace-nowrap">Writeups</Link>
          <Link href="/contact" className="hover:text-slate-100 transition-colors whitespace-nowrap">Contact</Link>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Bhargav Jani on GitHub"
            className="rounded-lg border border-slate-800 p-2 text-slate-400 hover:border-emerald-500/40 hover:text-emerald-400 transition-colors"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Bhargav Jani on LinkedIn"
            className="rounded-lg border border-slate-800 p-2 text-slate-400 hover:border-emerald-500/40 hover:text-emerald-400 transition-colors"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email Bhargav Jani"
            className="rounded-lg border border-slate-800 p-2 text-slate-400 hover:border-emerald-500/40 hover:text-emerald-400 transition-colors"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
