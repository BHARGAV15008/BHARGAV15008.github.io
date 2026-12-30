import { Link } from "wouter";
import { ArrowRight, BookOpen } from "lucide-react";
import {
  ACHIEVEMENT_HIGHLIGHTS,
  ACHIEVEMENT_TIMELINE,
  EXPERIENCE,
  HERO_IMAGE,
  KEY_METRICS,
  PROFILE,
  PUBLICATIONS,
  TECH_STACK,
  projects,
} from "@/src/lib/data";
import { SafeImage } from "@/src/components/ui/SafeImage";
import { InteractiveTerminal } from "@/src/components/sections/InteractiveTerminal";

export default function Home() {
  const featured = projects.filter((p) => p.featured).slice(0, 4);

  return (
    <div className="relative">
      {/* Split Hero */}
      <section className="digital-grid border-b border-slate-800/70">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-medium text-emerald-400">
                {PROFILE.handle} · {PROFILE.location}
              </p>
              <h1 className="mt-3 text-4xl sm:text-[2.75rem] font-bold tracking-tight text-slate-100 leading-[1.1]">
                Securing systems with offensive research and applied AI.
              </h1>
              <p className="mt-5 text-base leading-relaxed text-slate-400 max-w-xl">
                {PROFILE.summary}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/tools"
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-[#05120c] hover:bg-emerald-400 transition-colors whitespace-nowrap"
                >
                  Open Security Tools
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#0d131d] px-5 py-2.5 text-sm font-medium text-slate-200 hover:border-slate-500 hover:text-white transition-colors whitespace-nowrap"
                >
                  Browse Projects
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full overflow-hidden rounded-2xl border border-slate-800 bg-[#0d131d] min-h-[280px] lg:min-h-[380px]">
                <SafeImage
                  src={HERO_IMAGE}
                  alt="Modern cybersecurity engineering workstation displaying clean network topology analysis"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Full-width 4-column KPI strip below split */}
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-6 border-t border-slate-800/80 pt-8">
            {KEY_METRICS.map((metric) => (
              <div key={metric.label}>
                <div className="text-3xl font-bold text-slate-100 tabular-nums tracking-tight">
                  {metric.value}
                </div>
                <div className="mt-1 text-sm font-medium text-slate-300">{metric.label}</div>
                <div className="text-xs text-slate-500 mt-0.5">{metric.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Shell Section */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-100">
              Interactive Command Shell
            </h2>
            <p className="mt-1.5 text-sm text-slate-400">
              Run real SHA-256 hashing, IPv4 subnet calculations, indicator defanging, or quick navigation.
            </p>
          </div>
          <Link
            href="/tools"
            className="text-sm font-medium text-emerald-400 hover:text-emerald-300 transition-colors whitespace-nowrap"
          >
            Launch all 11 tools →
          </Link>
        </div>
        <InteractiveTerminal />
      </section>

      {/* Featured Projects */}
      <section className="border-t border-slate-800/70 bg-[#0a0f17]">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-100">
                Selected Engineering Work
              </h2>
              <p className="mt-1.5 text-sm text-slate-400">
                SOC/NDR platforms, encrypted traffic forensics, and multi-agent AI systems.
              </p>
            </div>
            <Link
              href="/projects"
              className="text-sm font-medium text-emerald-400 hover:text-emerald-300 transition-colors whitespace-nowrap"
            >
              View all {projects.length} projects →
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {featured.map((project) => (
              <article
                key={project.id}
                className="surface-panel surface-panel-hover rounded-2xl p-6 flex flex-col"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs text-slate-400 capitalize">
                      {project.category.replace("-", " / ")}
                    </p>
                    <h3 className="mt-1.5 text-xl font-semibold text-slate-100">
                      {project.title}
                    </h3>
                    {project.subtitle && (
                      <p className="mt-0.5 text-xs text-emerald-400/90">{project.subtitle}</p>
                    )}
                  </div>
                  <span className="text-xs font-mono text-slate-500 tabular-nums shrink-0">
                    {project.period || project.year}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-400 flex-1">
                  {project.description}
                </p>
                <p className="mt-4 pt-4 border-t border-slate-800/80 text-xs text-slate-500">
                  {project.technologies.join(" · ")}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="border-t border-slate-800/70">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-100">
                Experience
              </h2>
              <p className="mt-1.5 text-sm text-slate-400">
                Industry internships across cybersecurity, penetration testing, computer vision, and applied ML.
              </p>
            </div>
            <Link
              href="/skills"
              className="text-sm font-medium text-emerald-400 hover:text-emerald-300 transition-colors whitespace-nowrap"
            >
              Education & skills →
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {EXPERIENCE.map((exp) => (
              <article
                key={`${exp.role}-${exp.organization}`}
                className="surface-panel rounded-2xl p-6 flex flex-col"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-semibold text-slate-100">{exp.role}</h3>
                  <span className="text-xs font-mono text-slate-500 tabular-nums shrink-0">
                    {exp.period}
                  </span>
                </div>
                <p className="mt-1 text-sm text-emerald-400/90">
                  {exp.organization}
                  {exp.location ? ` · ${exp.location}` : ""}
                </p>
                <ul className="mt-4 space-y-2 text-sm text-slate-400 list-disc list-inside leading-relaxed flex-1">
                  {exp.bullets.slice(0, 3).map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <p className="mt-4 pt-4 border-t border-slate-800/80 text-xs text-slate-500">
                  {exp.technologies.join(" · ")}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Research, Publication & Timeline */}
      <section className="border-t border-slate-800/70 bg-[#0a0f17]">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-100">
                Research & Track Record
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Peer-reviewed conference publication, security toolkits, and production ML engineering.
              </p>

              {PUBLICATIONS.map((pub) => (
                <div
                  key={pub.title}
                  className="mt-6 rounded-2xl border border-emerald-500/25 bg-[#0d131d] p-5"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{pub.venue}</span>
                  </div>
                  <h3 className="mt-2 text-base font-semibold text-slate-100 leading-snug">
                    {pub.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">{pub.note}</p>
                </div>
              ))}

              <div className="mt-8 space-y-6">
                {ACHIEVEMENT_HIGHLIGHTS.map((item) => (
                  <div key={item.title} className="border-t border-slate-800 pt-5">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="text-base font-semibold text-slate-100">{item.title}</h3>
                      <span className="text-xs font-mono text-emerald-400 tabular-nums shrink-0">
                        {item.metric}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-slate-400 leading-relaxed">{item.description}</p>
                    <p className="mt-1 text-xs text-slate-500">{item.period}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="surface-panel rounded-2xl p-6 sm:p-8">
                <h3 className="text-lg font-semibold text-slate-100 mb-6">Recent Milestones</h3>
                <div className="divide-y divide-slate-800/80">
                  {ACHIEVEMENT_TIMELINE.map((entry) => (
                    <div key={entry.title} className="py-5 first:pt-0 last:pb-0">
                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                        <h4 className="text-base font-medium text-slate-100">{entry.title}</h4>
                        <span className="text-xs font-mono text-slate-400 shrink-0 tabular-nums">
                          {entry.date}
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                        {entry.description}
                      </p>
                      <p className="mt-2 text-xs text-emerald-400/90">
                        {entry.tags.join(" · ")}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8">
                <p className="text-xs font-medium text-slate-400 mb-3">Core Platforms & Stack</p>
                <p className="text-sm leading-7 text-slate-300">
                  {TECH_STACK.join("  ·  ")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
