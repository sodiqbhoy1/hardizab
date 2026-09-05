import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="w-full max-w-5xl">
        <p className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
          Error 404
        </p>

        <h1 className="font-display text-[7rem] leading-[0.8] uppercase sm:text-[10rem] md:text-[14rem]">
          404
        </h1>

        <div className="mt-10 border-t border-[var(--border)] pt-8 md:flex md:items-end md:justify-between md:gap-10">
          <div>
            <h2 className="font-display text-4xl uppercase sm:text-5xl">
              Page Not
              <span className="block text-[var(--accent)]">
                Found.
              </span>
            </h2>

            <p className="mt-5 max-w-md leading-relaxed text-[var(--muted)]">
              Looks like this page took a wrong turn. Let's get you back to
              the gym.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-4 md:mt-0">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 font-semibold text-black transition hover:scale-105"
            >
              Back Home
              <ArrowLeft size={18} />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-6 py-3 font-semibold transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              Contact Us
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
