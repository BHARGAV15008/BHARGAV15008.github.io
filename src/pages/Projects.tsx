import { useMemo, useState } from "react";
import { ExternalLink, GitFork, Globe } from "lucide-react";
import { GITHUB_ARCHIVE, GITHUB_STATS, projects } from "@/src/lib/data";
import type { Project, ProjectCategory } from "@/src/lib/types";
import { Modal } from "@/src/components/ui/Modal";

const CATEGORIES: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "security", label: "Security" },
  { id: "networking", label: "Networking" },
  { id: "ai-ml", label: "AI/ML" },
  { id: "data-science", label: "Data Science" },
  { id: "systems", label: "Systems" },
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<"all" | ProjectCategory>("all");
  const [selected, setSelected] = useState<Project | null>(null);

  const filtered = useMemo(
    () =>
      activeCategory === "all"
        ? projects
        : projects.filter((p) => p.category === activeCategory),
    [activeCategory],
  );

  return (
    <section className="mx-auto max-w-6xl px-6 py-14">
      <div className="mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-emerald-400">Engineering Portfolio</p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-100">
            Projects Portfolio
          </h1>
          <p className="mt-3 text-base text-slate-400 leading-relaxed">
            {projects.length} curated platforms and research systems synced with{" "}
            <a
              href={GITHUB_STATS.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 hover:text-emerald-300 underline decoration-emerald-500/40 underline-offset-4 transition-colors"
            >
              {GITHUB_STATS.publicRepos} public GitHub repositories
            </a>{" "}
            (active since {GITHUB_STATS.createdYear}).
          </p>
        </div>
        <a
          href={GITHUB_STATS.profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 self-start md:self-auto rounded-lg border border-slate-700 bg-[#0d131d] px-4 py-2 text-xs font-medium text-slate-200 hover:border-emerald-500/40 hover:text-emerald-300 transition-colors whitespace-nowrap"
        >
          Visit GitHub Profile
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      <div
        role="group"
        aria-label="Project categories"
        className="mb-8 inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-800 bg-[#0d131d] p-1"
      >
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            aria-pressed={activeCategory === cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
              activeCategory === cat.id
                ? "bg-emerald-500 text-[#05120c] font-semibold"
                : "text-slate-400 hover:text-slate-100"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((project) => (
          <article
            key={project.id}
            className="surface-panel surface-panel-hover rounded-2xl p-6 flex flex-col"
          >
            <div className="flex items-start justify-between gap-3">
              <p className="text-xs text-slate-400 capitalize">
                {project.category.replace("-", " / ")}
              </p>
              <div className="flex items-center gap-2.5 shrink-0">
                {typeof project.forks === "number" && project.forks > 0 && (
                  <span
                    className="inline-flex items-center gap-1 text-xs font-mono text-emerald-400 tabular-nums"
                    title={`${project.forks} GitHub forks`}
                  >
                    <GitFork className="h-3 w-3" aria-hidden="true" />
                    {project.forks}
                  </span>
                )}
                <span className="text-xs font-mono text-slate-500 tabular-nums">
                  {project.period || project.year}
                </span>
              </div>
            </div>

            <h2 className="mt-2 text-lg font-semibold text-slate-100">{project.title}</h2>
            {project.subtitle && (
              <p className="mt-0.5 text-xs text-emerald-400/90 leading-snug">{project.subtitle}</p>
            )}
            <p className="mt-2.5 text-sm text-slate-400 leading-relaxed flex-1">
              {project.description}
            </p>
            <p className="mt-4 text-xs text-slate-500">
              {project.technologies.slice(0, 4).join(" · ")}
            </p>

            <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-between gap-3 text-xs font-medium">
              <button
                type="button"
                onClick={() => setSelected(project)}
                className="text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                Inspect architecture
              </button>
              <div className="flex items-center gap-3">
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300 transition-colors"
                  >
                    Live <Globe className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-400 hover:text-slate-100 transition-colors"
                >
                  GitHub <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Research & Coursework GitHub Archive */}
      <div className="mt-16 pt-12 border-t border-slate-800/80">
        <div className="mb-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-100">
              Research & Coursework Archive
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Additional paper analyses, IIIT Delhi coursework, algorithms, and web repositories from GitHub.
            </p>
          </div>
          <span className="text-xs font-mono text-slate-500">
            Synced {GITHUB_STATS.lastUpdated}
          </span>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {GITHUB_ARCHIVE.map((repo) => (
            <a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="surface-panel surface-panel-hover rounded-xl p-4 flex flex-col gap-1.5 group"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-sm font-semibold text-slate-200 group-hover:text-emerald-300 transition-colors">
                  {repo.name}
                </h3>
                <ExternalLink
                  className="h-3.5 w-3.5 text-slate-500 group-hover:text-emerald-400 shrink-0 mt-0.5 transition-colors"
                  aria-hidden="true"
                />
              </div>
              <p className="text-xs text-slate-400 leading-relaxed flex-1">{repo.summary}</p>
              {repo.language && (
                <p className="text-[11px] font-mono text-slate-500 mt-1">{repo.language}</p>
              )}
            </a>
          ))}
        </div>
      </div>

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title || ""}
        subtitle={
          selected
            ? `${selected.category.replace("-", " / ")} · ${selected.period || selected.year}${
                selected.subtitle ? ` · ${selected.subtitle}` : ""
              }`
            : undefined
        }
        maxWidthClass="max-w-2xl"
      >
        {selected && (
          <div className="space-y-5 text-sm text-slate-300">
            <p className="leading-relaxed">{selected.description}</p>
            <div>
              <h3 className="text-sm font-semibold text-slate-100 mb-1.5">Architecture</h3>
              <p className="text-slate-400 leading-relaxed">{selected.architectureNote}</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-100 mb-2">Key Highlights</h3>
              <ul className="space-y-1.5 text-slate-300 list-disc list-inside">
                {selected.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-100 mb-1.5">Stack</h3>
              <p className="text-xs text-slate-400 font-mono">{selected.technologies.join(" · ")}</p>
            </div>
            <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center gap-3">
              <a
                href={selected.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-semibold text-[#05120c] hover:bg-emerald-400 transition-colors"
              >
                Open GitHub Repository
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              {selected.demoUrl && (
                <a
                  href={selected.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#121a27] px-4 py-2 text-xs font-medium text-slate-200 hover:border-emerald-500/40 hover:text-emerald-300 transition-colors"
                >
                  Open Live Demo
                  <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
