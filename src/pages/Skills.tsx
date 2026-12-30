import { BookOpen, GraduationCap } from "lucide-react";
import {
  EDUCATION,
  FOCUS_HIGHLIGHTS,
  PUBLICATIONS,
  certifications,
  skills,
} from "@/src/lib/data";

export default function Skills() {
  const programming = skills.filter((s) => s.category === "programming");
  const security = skills.filter((s) => s.category === "security");
  const aiMl = skills.filter((s) => s.category === "ai-ml");
  const infra = skills.filter((s) => s.category === "tools");

  return (
    <section className="mx-auto max-w-6xl px-6 py-14">
      <div className="mb-10 max-w-2xl">
        <p className="text-sm font-medium text-emerald-400">Capability Matrix</p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-100">
          Skills, Education & Certifications
        </h1>
        <p className="mt-3 text-base text-slate-400 leading-relaxed">
          Depth across penetration testing, network forensics, applied machine learning, computer vision, and full-stack systems engineering.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-6">
          <div className="surface-panel rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-slate-100 mb-5">Programming Languages</h2>
            <div className="space-y-4">
              {programming.map((s) => (
                <div key={s.name}>
                  <div className="flex items-baseline justify-between text-sm mb-1.5">
                    <span className="text-slate-200">{s.name}</span>
                    <span className="font-mono text-xs text-slate-400 tabular-nums">{s.level}%</span>
                  </div>
                  <div
                    className="h-1.5 rounded-full bg-slate-800 overflow-hidden"
                    role="progressbar"
                    aria-valuenow={s.level}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${s.name} proficiency`}
                  >
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${s.level}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <div className="surface-panel rounded-2xl p-6">
              <h2 className="text-base font-semibold text-slate-100 mb-4">Cybersecurity & Networking</h2>
              <ul className="space-y-2.5 text-sm text-slate-300">
                {security.map((s) => (
                  <li key={s.name} className="flex items-baseline justify-between gap-2 border-b border-slate-800/60 pb-2 last:border-0 last:pb-0">
                    <span>{s.name}</span>
                    <span className="font-mono text-xs text-slate-500 tabular-nums">{s.level}%</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="surface-panel rounded-2xl p-6">
              <h2 className="text-base font-semibold text-slate-100 mb-4">AI / ML & Computer Vision</h2>
              <ul className="space-y-2.5 text-sm text-slate-300">
                {aiMl.map((s) => (
                  <li key={s.name} className="flex items-baseline justify-between gap-2 border-b border-slate-800/60 pb-2 last:border-0 last:pb-0">
                    <span>{s.name}</span>
                    <span className="font-mono text-xs text-slate-500 tabular-nums">{s.level}%</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="surface-panel rounded-2xl p-6">
            <h2 className="text-base font-semibold text-slate-100 mb-3">Web, Cloud, Containers & Platforms</h2>
            <p className="text-sm leading-7 text-slate-300">
              {infra.map((s) => s.name).join("  ·  ")}
            </p>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="surface-panel rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <GraduationCap className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              <h2 className="text-lg font-semibold text-slate-100">Education</h2>
            </div>
            <ul className="divide-y divide-slate-800/80">
              {EDUCATION.map((ed) => (
                <li key={ed.degree} className="py-3.5 first:pt-0 last:pb-0">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="text-sm font-medium text-slate-200">{ed.degree}</p>
                    <span className="font-mono text-xs text-slate-500 shrink-0 tabular-nums">
                      {ed.period}
                    </span>
                  </div>
                  <p className="text-xs text-emerald-400/90 mt-0.5">{ed.institution}</p>
                  {ed.score && (
                    <p className="text-xs text-slate-400 mt-1 font-mono">{ed.score}</p>
                  )}
                  {ed.coursework && (
                    <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                      Coursework: {ed.coursework}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="surface-panel rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              <h2 className="text-lg font-semibold text-slate-100">Publications & Research</h2>
            </div>
            {PUBLICATIONS.map((pub) => (
              <div key={pub.title}>
                <p className="text-xs font-semibold text-emerald-400">{pub.venue}</p>
                <p className="text-sm font-medium text-slate-100 mt-1 leading-snug">{pub.title}</p>
                <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{pub.note}</p>
              </div>
            ))}
          </div>

          <div className="surface-panel rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-slate-100 mb-4">Certifications & Training</h2>
            <ul className="divide-y divide-slate-800/80">
              {certifications.map((cert) => (
                <li key={cert.name} className="py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-slate-200">{cert.name}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{cert.issuer}</p>
                  </div>
                  <span
                    className={`text-xs font-medium shrink-0 ${
                      cert.status === "completed" ? "text-emerald-400" : "text-amber-300"
                    }`}
                  >
                    {cert.status === "completed"
                      ? cert.validUntil
                        ? `Done · ${cert.validUntil}`
                        : "Done"
                      : cert.validUntil || "In progress"}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="surface-panel rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-slate-100 mb-4">Profile Snapshot</h2>
            <ul className="divide-y divide-slate-800/80">
              {FOCUS_HIGHLIGHTS.map((item) => (
                <li key={item.label} className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-slate-200">{item.label}</p>
                    <p className="text-xs text-slate-500">{item.detail}</p>
                  </div>
                  <span className="font-mono text-xs text-emerald-400 shrink-0 tabular-nums">
                    {item.metric}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
