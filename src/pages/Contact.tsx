import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  Copy,
  Check,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Clock,
  Phone,
} from "lucide-react";
import { GITHUB_STATS, KEY_METRICS, PROFILE, RESUME_DOCUMENTS } from "@/src/lib/data";
import { useToast } from "@/src/components/ui/ToastProvider";

interface ContactPageProps {
  onOpenResume: () => void;
}

interface Receipt {
  referenceId?: string;
  receivedAt?: string;
  message: string;
  mode: "recorded" | "mailto-fallback";
  draft: {
    name: string;
    email: string;
    subject: string;
    message: string;
  };
}

function buildMailtoHref(draft: Receipt["draft"]): string {
  const subject = encodeURIComponent(draft.subject || "Portfolio Inquiry");
  const body = encodeURIComponent(
    `Hi Bhargav,\n\n${draft.message}\n\n—\nFrom: ${draft.name}\nReply-to: ${draft.email}`,
  );
  return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
}

export default function Contact({ onOpenResume }: ContactPageProps) {
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const clientErrors: Record<string, string> = {};
    if (name.trim().length < 2) clientErrors.name = "Enter at least 2 characters.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      clientErrors.email = "Enter a valid email address.";
    if (subject.trim().length < 4) clientErrors.subject = "Subject must be at least 4 characters.";
    if (message.trim().length < 10)
      clientErrors.message = "Message must be at least 10 characters.";

    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      return;
    }

    const draft = {
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
    };

    setFieldErrors({});
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draft),
      });

      // On static hosts (like GitHub Pages), POST /api/contact returns 404/405.
      // Fall back gracefully to a pre-filled email draft and clipboard copy.
      if (res.status === 404 || res.status === 405) {
        setReceipt({
          mode: "mailto-fallback",
          message:
            "This deployment does not include an email backend yet. Your message is ready below—click 'Open in Email App' or copy it to send directly to Bhargav.",
          draft,
        });
        toast({
          title: "Ready to email directly",
          description: "Use 'Open in Email App' or copy your message.",
          variant: "success",
        });
        return;
      }

      const rawBody = await res.text();
      let data: {
        referenceId?: string;
        receivedAt?: string;
        message?: string;
        errors?: { field: string; message: string }[];
      } = {};
      try {
        data = rawBody ? JSON.parse(rawBody) : {};
      } catch {
        data = {};
      }

      if (!res.ok) {
        const serverErrs: Record<string, string> = {};
        if (Array.isArray(data.errors)) {
          for (const err of data.errors) {
            serverErrs[err.field] = err.message;
          }
        }
        setFieldErrors(serverErrs);
        toast({
          title: "Could not send message",
          description: data.message || "Please check the form fields.",
          variant: "error",
        });
        return;
      }

      if (!data.referenceId || !data.receivedAt || !data.message) {
        throw new Error("Unexpected response from server.");
      }

      setReceipt({
        mode: "recorded",
        referenceId: data.referenceId,
        receivedAt: data.receivedAt,
        message: data.message,
        draft,
      });
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      toast({
        title: "Inquiry recorded",
        description: `Reference ${data.referenceId}`,
        variant: "success",
      });
    } catch {
      setReceipt({
        mode: "mailto-fallback",
        message:
          "Could not reach the message server. Your message is preserved below—click 'Open in Email App' or copy it to send directly to Bhargav.",
        draft,
      });
      toast({
        title: "Server unavailable",
        description: "Send directly using your email app or copy the draft.",
        variant: "error",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const copyText = async (text: string, onDone: () => void) => {
    try {
      await navigator.clipboard.writeText(text);
      onDone();
      toast({ title: "Copied to clipboard", variant: "success" });
    } catch {
      toast({
        title: "Copy failed",
        description: "Select and copy the text manually.",
        variant: "error",
      });
    }
  };

  const inputClass =
    "w-full rounded-lg border border-slate-700 bg-[#080d14] px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:border-emerald-500 focus:outline-none";

  return (
    <section className="mx-auto max-w-6xl px-6 py-14">
      <div className="mb-10 max-w-2xl">
        <p className="text-sm font-medium text-emerald-400">Direct Channel</p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-100">
          Get in Touch
        </h1>
        <p className="mt-3 text-base text-slate-400 leading-relaxed">
          Available for security assessments, collaborative research, and AI engineering discussions.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7">
          <div className="surface-panel rounded-2xl p-6 sm:p-8">
            <h2 className="text-lg font-semibold text-slate-100 mb-6">Send a Message</h2>

            {receipt ? (
              <div
                className={`rounded-xl border p-6 space-y-4 ${
                  receipt.mode === "recorded"
                    ? "border-emerald-500/30 bg-emerald-500/10"
                    : "border-amber-500/30 bg-amber-500/10"
                }`}
              >
                <div
                  className={`flex items-center gap-2 font-semibold ${
                    receipt.mode === "recorded" ? "text-emerald-400" : "text-amber-300"
                  }`}
                >
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                  <span>
                    {receipt.mode === "recorded"
                      ? "Inquiry Recorded"
                      : "Ready to Send via Email"}
                  </span>
                </div>
                <p className="text-sm text-slate-200 leading-relaxed">{receipt.message}</p>
                {receipt.referenceId && (
                  <p className="font-mono text-xs text-slate-300">
                    Reference ID: <span className="text-emerald-300">{receipt.referenceId}</span>
                  </p>
                )}

                <div className="rounded-lg border border-slate-800 bg-[#080d14] p-3.5 text-xs text-slate-300 space-y-1">
                  <p>
                    <span className="text-slate-500">To:</span> {PROFILE.email}
                  </p>
                  <p>
                    <span className="text-slate-500">Subject:</span> {receipt.draft.subject}
                  </p>
                  <p className="whitespace-pre-wrap text-slate-400 pt-1">
                    {receipt.draft.message}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={buildMailtoHref(receipt.draft)}
                    className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-semibold text-[#05120c] hover:bg-emerald-400 transition-colors"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    Open in Email App
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      const formatted = `To: ${PROFILE.email}\nSubject: ${receipt.draft.subject}\nFrom: ${receipt.draft.name} <${receipt.draft.email}>\n\n${receipt.draft.message}`;
                      void copyText(formatted, () => {
                        setCopiedDraft(true);
                        window.setTimeout(() => setCopiedDraft(false), 2000);
                      });
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#121a27] px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-emerald-500/40 transition-colors"
                  >
                    {copiedDraft ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    {copiedDraft ? "Copied" : "Copy Message"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setReceipt(null)}
                    className="rounded-lg border border-slate-700 px-3.5 py-2 text-xs font-medium text-slate-300 hover:border-slate-500 transition-colors"
                  >
                    {receipt.mode === "recorded" ? "Send another message" : "Edit message"}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300 mb-1.5">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      aria-invalid={Boolean(fieldErrors.name)}
                      aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (fieldErrors.name) setFieldErrors((prev) => ({ ...prev, name: "" }));
                      }}
                      placeholder="Your name"
                      className={inputClass}
                    />
                    {fieldErrors.name && (
                      <p id="contact-name-error" className="mt-1 text-xs text-rose-400">{fieldErrors.name}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-medium text-slate-300 mb-1.5">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (fieldErrors.email) setFieldErrors((prev) => ({ ...prev, email: "" }));
                      }}
                      placeholder="you@example.com"
                      className={inputClass}
                    />
                    {fieldErrors.email && (
                      <p id="contact-email-error" className="mt-1 text-xs text-rose-400">{fieldErrors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-medium text-slate-300 mb-1.5">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    aria-invalid={Boolean(fieldErrors.subject)}
                    aria-describedby={fieldErrors.subject ? "contact-subject-error" : undefined}
                    onChange={(e) => {
                      setSubject(e.target.value);
                      if (fieldErrors.subject) setFieldErrors((prev) => ({ ...prev, subject: "" }));
                    }}
                    placeholder="Security assessment, collaboration, or inquiry"
                    className={inputClass}
                  />
                  {fieldErrors.subject && (
                    <p id="contact-subject-error" className="mt-1 text-xs text-rose-400">{fieldErrors.subject}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-medium text-slate-300 mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    aria-invalid={Boolean(fieldErrors.message)}
                    aria-describedby={fieldErrors.message ? "contact-message-error" : undefined}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (fieldErrors.message) setFieldErrors((prev) => ({ ...prev, message: "" }));
                    }}
                    placeholder="Share project scope, timelines, or questions..."
                    className={`${inputClass} resize-y`}
                  />
                  {fieldErrors.message && (
                    <p id="contact-message-error" className="mt-1 text-xs text-rose-400">{fieldErrors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-[#05120c] hover:bg-emerald-400 disabled:opacity-50 transition-colors"
                >
                  {submitting ? "Sending..." : "Send Message"}
                </button>
                <p className="text-xs text-slate-500 text-center">
                  Logs your inquiry and prepares a pre-filled email draft to{" "}
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-slate-400 hover:text-emerald-300 underline decoration-slate-700 underline-offset-2 transition-colors"
                  >
                    {PROFILE.email}
                  </a>
                  .
                </p>
              </form>
            )}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="surface-panel rounded-2xl p-6 space-y-4">
            <h2 className="text-base font-semibold text-slate-100">Contact Details</h2>
            <div className="flex items-start justify-between gap-3 text-sm">
              <div className="flex items-start gap-3 min-w-0">
                <Mail className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-xs text-slate-500">Email</p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-slate-200 hover:text-emerald-300 transition-colors break-all"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                aria-label="Copy email address"
                onClick={() =>
                  void copyText(PROFILE.email, () => {
                    setCopiedEmail(true);
                    window.setTimeout(() => setCopiedEmail(false), 2000);
                  })
                }
                className="shrink-0 rounded-md border border-slate-800 bg-[#080d14] p-1.5 text-slate-400 hover:border-emerald-500/40 hover:text-emerald-300 transition-colors"
              >
                {copiedEmail ? (
                  <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            </div>
            <div className="flex items-start gap-3 text-sm">
              <Phone className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-xs text-slate-500">Phone</p>
                <a
                  href={`tel:${PROFILE.phone.replace(/[^+\d]/g, "")}`}
                  className="text-slate-200 hover:text-emerald-300 transition-colors font-mono text-[13px]"
                >
                  {PROFILE.phone}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3 text-sm">
              <MapPin className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-xs text-slate-500">Location</p>
                <p className="text-slate-200">{PROFILE.location}</p>
              </div>
            </div>
            <div className="flex items-start gap-3 text-sm">
              <Clock className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-xs text-slate-500">Response Window</p>
                <p className="text-slate-200">Usually within 24 hours</p>
              </div>
            </div>
          </div>

          <div className="surface-panel rounded-2xl p-6 space-y-3">
            <h2 className="text-base font-semibold text-slate-100">Profiles & Resumes</h2>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-lg border border-slate-800 bg-[#080d14] px-4 py-3 text-sm hover:border-emerald-500/40 transition-colors"
            >
              <span className="flex items-center gap-2.5 text-slate-200">
                <Github className="h-4 w-4 text-slate-400" aria-hidden="true" /> GitHub
              </span>
              <span className="font-mono text-xs text-slate-400">
                @{PROFILE.handle} · {GITHUB_STATS.publicRepos} repos
              </span>
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-lg border border-slate-800 bg-[#080d14] px-4 py-3 text-sm hover:border-emerald-500/40 transition-colors"
            >
              <span className="flex items-center gap-2.5 text-slate-200">
                <Linkedin className="h-4 w-4 text-slate-400" aria-hidden="true" /> LinkedIn
              </span>
              <span className="font-mono text-xs text-slate-400">bhargav-jani</span>
            </a>
            <button
              type="button"
              onClick={onOpenResume}
              className="w-full flex items-center justify-between rounded-lg border border-slate-800 bg-[#080d14] px-4 py-3 text-sm hover:border-emerald-500/40 transition-colors"
            >
              <span className="flex items-center gap-2.5 text-slate-200">
                <FileText className="h-4 w-4 text-emerald-400" aria-hidden="true" /> Resume / CV Hub
              </span>
              <span className="text-xs text-emerald-400 font-medium">3 PDFs & Print</span>
            </button>
            <div className="pt-2 space-y-1.5">
              {RESUME_DOCUMENTS.map((doc) => (
                <a
                  key={doc.id}
                  href={doc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-1 py-1 text-xs text-slate-400 hover:text-emerald-300 transition-colors"
                >
                  <span>{doc.label}</span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500">
                    PDF <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="surface-panel rounded-2xl p-6 grid grid-cols-2 gap-4">
            {KEY_METRICS.map((m) => (
              <div key={m.label}>
                <p className="text-2xl font-bold text-slate-100 tabular-nums">{m.value}</p>
                <p className="text-xs text-slate-400 mt-0.5">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
