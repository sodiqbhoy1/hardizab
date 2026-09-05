import Image from "next/image";
import Footer from "@/components/Footers";
import Navbar from "@/components/Navbar";
import { ArrowDownRight } from "lucide-react";

export const metadata = {
  title: "About Us | YourGym",
  description:
    "Learn about YourGym, our story, our values, and our commitment to helping people become stronger.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main>
        {/* Page Hero */}
        <section className="px-6 pb-20 pt-40 md:pb-28 md:pt-48">
          <div className="mx-auto max-w-7xl">
            <p className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
              About YourGym
            </p>

            <h1 className="font-display max-w-6xl text-6xl leading-[0.9] uppercase sm:text-7xl md:text-8xl lg:text-9xl">
              Built For
              <span className="block text-[var(--accent)]">
                People Who
              </span>
              Want More.
            </h1>
          </div>
        </section>

        {/* Story */}
        <section className="border-t border-[var(--border)] px-6 py-24 md:py-32">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:gap-24">
            
            {/* Image */}
            <div className="overflow-hidden rounded-2xl">
              <Image
                src="/images/gym-about.jpg"
                alt="Inside YourGym"
                width={900}
                height={1000}
                className="h-[500px] w-full object-cover md:h-[700px]"
              />
            </div>

            {/* Story */}
            <div className="flex flex-col justify-center">
              <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                Our Story
              </p>

              <h2 className="font-display text-5xl leading-[0.95] uppercase sm:text-6xl">
                More Than
                <span className="block text-[var(--accent)]">
                  A Workout.
                </span>
              </h2>

              <div className="mt-8 space-y-5 leading-relaxed text-[var(--muted)]">
                <p>
                  YourGym was created with one simple belief: everyone
                  deserves a place where they can work hard, stay consistent,
                  and become stronger.
                </p>

                <p>
                  Whether you're stepping into a gym for the first time or
                  you've been training for years, our goal is to provide an
                  environment that keeps you motivated and moving forward.
                </p>

                <p>
                  We are building more than a fitness facility. We are
                  building a community of people who encourage each other,
                  challenge their limits, and celebrate progress.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="bg-[var(--foreground)] px-6 py-24 text-[var(--background)] md:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-neutral-500">
                What We Stand For
              </p>

              <h2 className="font-display text-5xl leading-[0.95] uppercase sm:text-6xl md:text-7xl">
                Discipline.
                <span className="block text-neutral-500">
                  Consistency.
                </span>
                Results.
              </h2>
            </div>

            <div className="mt-16 grid gap-8 border-t border-neutral-300 pt-8 md:grid-cols-3">
              <div>
                <span className="font-display text-4xl text-[var(--accent)]">
                  01
                </span>

                <h3 className="mt-8 text-xl font-bold uppercase">
                  Discipline
                </h3>

                <p className="mt-4 leading-relaxed text-neutral-500">
                  Show up, put in the work, and keep moving even when
                  motivation fades.
                </p>
              </div>

              <div>
                <span className="font-display text-4xl text-[var(--accent)]">
                  02
                </span>

                <h3 className="mt-8 text-xl font-bold uppercase">
                  Consistency
                </h3>

                <p className="mt-4 leading-relaxed text-neutral-500">
                  Real transformation comes from small efforts repeated
                  consistently over time.
                </p>
              </div>

              <div>
                <span className="font-display text-4xl text-[var(--accent)]">
                  03
                </span>

                <h3 className="mt-8 text-xl font-bold uppercase">
                  Results
                </h3>

                <p className="mt-4 leading-relaxed text-neutral-500">
                  We focus on meaningful progress and helping every member
                  move closer to their goals.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="px-6 py-24 md:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col gap-8 border-t border-[var(--border)] pt-10 md:flex-row md:items-end md:justify-between">
              <h2 className="font-display max-w-4xl text-5xl uppercase leading-[0.95] sm:text-6xl md:text-7xl">
                Ready To
                <span className="block text-[var(--accent)]">
                  Get Started?
                </span>
              </h2>

              <a
                href="/contact"
                className="inline-flex w-fit items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 font-semibold text-black transition hover:scale-105"
              >
                Start Training
                <ArrowDownRight size={20} />
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}