import { Link } from "wouter";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-6 py-24 text-center">
      <p className="font-mono text-sm text-emerald-400">404</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-100">
        Page not found
      </h1>
      <p className="mt-3 text-sm text-slate-400">
        The requested route does not exist in this portfolio.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center justify-center rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-[#05120c] hover:bg-emerald-400 transition-colors"
      >
        Return Home
      </Link>
    </section>
  );
}
