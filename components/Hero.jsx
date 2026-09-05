import Link from "next/link";
import { ArrowDownRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden px-6 pt-24">
      <div className="mx-auto w-full max-w-7xl">
        
        {/* Small label */}
        <div className="mb-6 flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
          
          <p className="text-sm uppercase tracking-[0.2em] text-[var(--muted)]">
            Train • Transform • Repeat
          </p>
        </div>

        {/* Main Heading */}
        <h1 className="font-display max-w-5xl text-6xl leading-[0.95] uppercase sm:text-7xl md:text-8xl lg:text-9xl">
          Build Your
          <span className="block text-[var(--accent)]">
            Strongest
          </span>
          Self.
        </h1>

        {/* Bottom content */}
        <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          
          <p className="max-w-md text-base leading-relaxed text-[var(--muted)] md:text-lg">
            More than just a gym. A place to challenge yourself,
            build strength, and become the best version of you.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 font-semibold text-black transition hover:scale-105"
            >
              Join Now
              <ArrowDownRight size={20} />
            </Link>

            <Link
              href="/programs"
              className="rounded-full border border-[var(--border)] px-6 py-3 font-semibold transition hover:border-[var(--foreground)]"
            >
              Explore Programs
            </Link>
          </div>

        </div>
      </div>

      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-32 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full border border-[var(--border)] md:h-[500px] md:w-[500px]" />
    </section>
  );
}