import { Download, ExternalLink, FileText, Printer } from "lucide-react";
import { Modal } from "@/src/components/ui/Modal";
import {
  EDUCATION,
  EXPERIENCE,
  KEY_METRICS,
  PROFILE,
  PUBLICATIONS,
  RESUME_DOCUMENTS,
  certifications,
  projects,
  skills,
} from "@/src/lib/data";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

function buildMarkdownResume(): string {
  const experienceMd = EXPERIENCE.map(
    (exp) =>
      `### ${exp.role} — ${exp.organization}${exp.location ? ` (${exp.location})` : ""} (${exp.period})\n` +
      exp.bullets.map((b) => `- ${b}`).join("\n"),
  ).join("\n\n");

  const educationMd = EDUCATION.map(
    (ed) =>
      `- **${ed.degree}**, ${ed.institution} (${ed.period})${ed.score ? ` — ${ed.score}` : ""}` +
      (ed.coursework ? `\n  Coursework: ${ed.coursework}` : ""),
  ).join("\n");

  const publicationsMd = PUBLICATIONS.map(
    (pub) => `- **${pub.venue}**: "${pub.title}" — ${pub.note}`,
  ).join("\n");

  const certsMd = certifications
    .map(
      (c) =>
        `- ${c.name} (${c.issuer}${c.validUntil ? ` · ${c.validUntil}` : ""}${
          c.status === "in-progress" ? " · In Progress" : ""
        })`,
    )
    .join("\n");

  const featuredProjects = projects
    .filter((p) => p.featured)
    .map((p) => `- **${p.title}** (${p.period || p.year}): ${p.description}`)
    .join("\n");

  const progSkills = skills
    .filter((s) => s.category === "programming")
    .map((s) => s.name)
    .join(", ");
  const secSkills = skills
    .filter((s) => s.category === "security")
    .map((s) => s.name)
    .join(", ");
  const aiSkills = skills
    .filter((s) => s.category === "ai-ml")
    .map((s) => s.name)
    .join(", ");
  const toolSkills = skills
    .filter((s) => s.category === "tools")
    .map((s) => s.name)
    .join(", ");

  return `# ${PROFILE.name}
${PROFILE.role}
${PROFILE.location} | ${PROFILE.phone} | ${PROFILE.email}
GitHub: ${PROFILE.github} | LinkedIn: ${PROFILE.linkedin}

## Summary
${PROFILE.summary}

## Impact
${KEY_METRICS.map((m) => `- ${m.value} ${m.label} (${m.detail})`).join("\n")}

## Experience
${experienceMd}

## Selected Projects
${featuredProjects}

## Education
${educationMd}

## Publications & Research
${publicationsMd}

## Technical Capabilities
- **Languages**: ${progSkills}
- **Security & Networking**: ${secSkills}
- **AI & ML**: ${aiSkills}
- **Web, Cloud & DevOps**: ${toolSkills}

## Certifications & Training
${certsMd}
`;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const downloadMarkdown = () => {
    const content = buildMarkdownResume();
    const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Bhargav_Jani_Resume.md";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={`${PROFILE.name} — Resumes & CV`}
      subtitle={`${PROFILE.location} · ${PROFILE.phone} · ${PROFILE.email}`}
      maxWidthClass="max-w-3xl"
    >
      <div className="space-y-6 text-sm text-slate-300">
        {/* Official PDF Downloads */}
        <section className="no-print space-y-3 border-b border-slate-800 pb-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-semibold text-slate-100">Official PDF Resumes</h3>
              <p className="text-xs text-slate-400 mt-0.5">
                View or download role-tailored PDF copies directly.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={downloadMarkdown}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#121a27] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-emerald-500/40 hover:text-emerald-300 transition-colors"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Export .md
              </button>
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-[#05120c] hover:bg-emerald-400 transition-colors"
              >
                <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                Print CV
              </button>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-3">
            {RESUME_DOCUMENTS.map((doc) => (
              <div
                key={doc.id}
                className="rounded-xl border border-slate-800 bg-[#080d14] p-3.5 flex flex-col gap-3"
              >
                <div className="flex items-start gap-2.5">
                  <FileText className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-100 leading-snug">{doc.label}</p>
                    <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">{doc.subtitle}</p>
                  </div>
                </div>
                <div className="mt-auto flex items-center gap-2 pt-2 border-t border-slate-800/80 text-xs">
                  <a
                    href={doc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-emerald-400 hover:text-emerald-300 transition-colors"
                  >
                    View <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                  <span className="text-slate-700" aria-hidden="true">·</span>
                  <a
                    href={doc.url}
                    download={doc.fileName}
                    className="inline-flex items-center gap-1 text-slate-300 hover:text-white transition-colors"
                  >
                    Download <Download className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h3 className="text-base font-semibold text-slate-100 mb-2">Profile</h3>
          <p className="leading-relaxed text-slate-300">{PROFILE.summary}</p>
          <p className="mt-2 text-xs text-slate-400 font-mono">
            {PROFILE.email} · {PROFILE.phone} · {PROFILE.location}
          </p>
        </section>

        <section className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-y border-slate-800 py-4">
          {KEY_METRICS.map((m) => (
            <div key={m.label}>
              <div className="text-xl font-semibold text-emerald-400 tabular-nums">{m.value}</div>
              <div className="text-xs text-slate-400 mt-0.5">{m.label}</div>
            </div>
          ))}
        </section>

        <section>
          <h3 className="text-base font-semibold text-slate-100 mb-3">Professional Experience</h3>
          <div className="space-y-4">
            {EXPERIENCE.map((exp) => (
              <div key={`${exp.role}-${exp.organization}`} className="border-b border-slate-800/70 pb-3.5 last:border-0 last:pb-0">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-medium text-slate-100">
                    {exp.role} <span className="text-slate-400 font-normal">— {exp.organization}</span>
                  </span>
                  <span className="text-xs font-mono text-slate-500 tabular-nums">{exp.period}</span>
                </div>
                <ul className="mt-1.5 space-y-1 text-xs text-slate-400 list-disc list-inside leading-relaxed">
                  {exp.bullets.slice(0, 2).map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h3 className="text-base font-semibold text-slate-100 mb-3">Education</h3>
          <div className="space-y-2.5">
            {EDUCATION.slice(0, 2).map((ed) => (
              <div key={ed.degree} className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-800/60 pb-2.5 last:border-0 last:pb-0">
                <div>
                  <p className="font-medium text-slate-100 text-xs sm:text-sm">{ed.degree}</p>
                  <p className="text-xs text-slate-400">{ed.institution}</p>
                </div>
                <span className="text-xs font-mono text-slate-500 tabular-nums">
                  {ed.period}{ed.score ? ` · ${ed.score}` : ""}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h3 className="text-base font-semibold text-slate-100 mb-2">Publications & Research</h3>
          {PUBLICATIONS.map((pub) => (
            <div key={pub.title} className="rounded-xl border border-slate-800 bg-[#080d14] p-3.5 text-xs">
              <p className="font-semibold text-emerald-400">{pub.venue}</p>
              <p className="mt-1 text-slate-100 font-medium">{pub.title}</p>
              <p className="mt-1 text-slate-400 leading-relaxed">{pub.note}</p>
            </div>
          ))}
        </section>

        <section>
          <h3 className="text-base font-semibold text-slate-100 mb-3">Selected Engineering Work</h3>
          <div className="space-y-3">
            {projects.filter((p) => p.featured).map((project) => (
              <div key={project.id} className="border-b border-slate-800/70 pb-3 last:border-0">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-medium text-slate-100">{project.title}</span>
                  <span className="text-xs font-mono text-slate-500 tabular-nums">{project.period || project.year}</span>
                </div>
                <p className="mt-1 text-xs text-slate-400 leading-relaxed">{project.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h3 className="text-base font-semibold text-slate-100 mb-3">Certifications & Training</h3>
          <div className="grid sm:grid-cols-2 gap-2 text-xs">
            {certifications.map((cert) => (
              <div key={cert.name} className="flex items-center justify-between border-b border-slate-800/60 py-1.5 gap-2">
                <span className="text-slate-200">{cert.name}</span>
                <span className="text-slate-500 shrink-0">
                  {cert.status === "completed" ? cert.validUntil || "Active" : cert.validUntil || "In Progress"}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </Modal>
  );
}
