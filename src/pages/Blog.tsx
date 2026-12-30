import { useState } from "react";
import { blogPosts } from "@/src/lib/data";
import type { BlogPost } from "@/src/lib/types";
import { formatDate } from "@/src/lib/security";
import { SafeImage } from "@/src/components/ui/SafeImage";
import { Modal } from "@/src/components/ui/Modal";

export default function Blog() {
  const [selected, setSelected] = useState<BlogPost | null>(null);
  const [showAll, setShowAll] = useState(false);

  const visiblePosts = showAll ? blogPosts : blogPosts.slice(0, 6);

  return (
    <section className="mx-auto max-w-6xl px-6 py-14">
      <div className="mb-10 max-w-2xl">
        <p className="text-sm font-medium text-emerald-400">Research Notes</p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-100">
          Writeups & Articles
        </h1>
        <p className="mt-3 text-base text-slate-400 leading-relaxed">
          Complete technical articles covering defensive engineering, AI-driven detection, malware triage, and container hardening.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visiblePosts.map((post) => (
          <article
            key={post.id}
            className="surface-panel surface-panel-hover rounded-2xl overflow-hidden flex flex-col"
          >
            <SafeImage
              src={post.imageUrl}
              variant={post.svgVariant}
              alt={post.title}
              className="h-44 w-full object-cover"
            />
            <div className="p-6 flex flex-col flex-1">
              <p className="text-xs text-slate-400">
                {post.category} · {formatDate(post.publishedAt)} · {post.readTime} min read
              </p>
              <h2 className="mt-2 text-lg font-semibold text-slate-100 leading-snug">
                {post.title}
              </h2>
              <p className="mt-2 text-sm text-slate-400 leading-relaxed flex-1">
                {post.excerpt}
              </p>
              <button
                type="button"
                onClick={() => setSelected(post)}
                className="mt-5 self-start text-sm font-medium text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                Read article →
              </button>
            </div>
          </article>
        ))}
      </div>

      {blogPosts.length > 6 && (
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="rounded-lg border border-slate-700 bg-[#0d131d] px-5 py-2.5 text-sm font-medium text-slate-200 hover:border-emerald-500/50 hover:text-emerald-300 transition-colors"
          >
            {showAll ? "Show fewer articles" : `View all ${blogPosts.length} articles`}
          </button>
        </div>
      )}

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title || ""}
        subtitle={
          selected
            ? `${selected.category} · ${formatDate(selected.publishedAt)} · ${selected.readTime} min read`
            : undefined
        }
        maxWidthClass="max-w-3xl"
      >
        {selected && (
          <div className="space-y-6 text-sm text-slate-300">
            <div className="overflow-hidden rounded-xl border border-slate-800">
              <SafeImage
                src={selected.imageUrl}
                variant={selected.svgVariant}
                alt={selected.title}
                className="h-56 w-full object-cover"
              />
            </div>

            <div className="space-y-4 leading-relaxed whitespace-pre-line">
              {selected.content}
            </div>

            {selected.codeSnippet && (
              <div className="rounded-xl border border-slate-800 bg-[#080d14] p-4">
                <p className="text-xs font-medium text-slate-400 mb-2">
                  {selected.codeSnippet.label}
                </p>
                <pre className="font-mono text-xs text-emerald-300 overflow-x-auto whitespace-pre-wrap">
                  {selected.codeSnippet.code}
                </pre>
              </div>
            )}

            <div className="border-t border-slate-800 pt-4">
              <h3 className="text-sm font-semibold text-slate-100 mb-2">Key Takeaways</h3>
              <ul className="space-y-1.5 text-slate-300 list-disc list-inside">
                {selected.keyTakeaways.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
