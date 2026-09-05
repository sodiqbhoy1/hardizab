import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

export default function AboutPreview() {
  return (
    <section className="px-6 py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
        
        {/* Image */}
        <div className="relative overflow-hidden rounded-2xl border border-[var(--border)]">
          <Image
            src="/images/gym-about.jpg"
            alt="People training at our gym"
            width={800}
            height={900}
            className="h-[450px] w-full object-cover md:h-[600px]"
          />

          {/* Small overlay badge */}
          <div className="absolute bottom-6 left-6 bg-[var(--accent)] px-5 py-4 text-black">
            <p className="font-display text-3xl">TRAIN.</p>
            <p className="font-display text-3xl">GROW.</p>
            <p className="font-display text-3xl">REPEAT.</p>
          </div>
        </div>

        {/* Content */}
        <div>
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            Who We Are
          </p>

          <h2 className="font-display text-5xl leading-[0.95] uppercase sm:text-6xl md:text-7xl">
            More Than
            <span className="block text-[var(--accent)]">
              Just A Gym.
            </span>
          </h2>

          <p className="mt-8 max-w-xl leading-relaxed text-[var(--muted)]">
            We believe fitness is more than lifting weights. It's about
            discipline, consistency, confidence, and becoming a stronger
            version of yourself every single day.
          </p>

          <p className="mt-4 max-w-xl leading-relaxed text-[var(--muted)]">
            Our space is built for everyone—from beginners taking their first
            step to experienced athletes pushing beyond their limits.
          </p>

          <Link
            href="/about"
            className="mt-8 inline-flex items-center gap-2 border-b border-[var(--accent)] pb-2 font-semibold transition hover:text-[var(--accent)]"
          >
            Discover Our Story
            <ArrowUpRight size={18} />
          </Link>
        </div>

      </div>
    </section>
  );
}