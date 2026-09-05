import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="bg-[var(--accent)] px-6 py-24 text-black md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          
          {/* Main Content */}
          <div className="max-w-4xl">
            <p className="mb-6 text-sm font-bold uppercase tracking-[0.2em]">
              Your Journey Starts Here
            </p>

            <h2 className="font-display text-6xl leading-[0.9] uppercase sm:text-7xl md:text-8xl lg:text-9xl">
              Stop Waiting.
              <span className="block">
                Start Training.
              </span>
            </h2>
          </div>

          {/* CTA */}
          <div className="max-w-sm">
            <p className="mb-6 leading-relaxed text-black/70">
              Your goals won't achieve themselves. Take the first step today
              and become part of a community committed to getting stronger.
            </p>

            <Link
              href="/contact"
              className="inline-flex items-center gap-3 rounded-full bg-black px-7 py-4 font-semibold text-white transition hover:scale-105"
            >
              Join The Gym
              <ArrowUpRight size={20} />
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}