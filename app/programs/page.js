import Link from "next/link";
import Footer from "@/components/Footers";
import Navbar from "@/components/Navbar";
import { ArrowUpRight } from "lucide-react";

export const metadata = {
  title: "Programs | YourGym",
  description:
    "Explore our fitness programs designed to help you build strength, improve fitness, and achieve your goals.",
};

const programs = [
  {
    number: "01",
    title: "Strength Training",
    description:
      "Build strength, power, and confidence through structured resistance training designed for steady progress.",
    idealFor: "Anyone looking to build strength and muscle.",
  },
  {
    number: "02",
    title: "Personal Training",
    description:
      "Get one-on-one guidance, personalized workouts, and professional support focused on your individual goals.",
    idealFor: "Members who want personalized attention.",
  },
  {
    number: "03",
    title: "Body Transformation",
    description:
      "Follow a structured approach combining training and consistency to help you work towards your body transformation goals.",
    idealFor: "Anyone focused on changing their body composition.",
  },
  {
    number: "04",
    title: "Fitness & Cardio",
    description:
      "Improve your endurance, stamina, mobility, and overall fitness with effective cardio and conditioning workouts.",
    idealFor: "Beginners and members improving overall fitness.",
  },
];

export default function ProgramsPage() {
  return (
    <>
      <Navbar />

      <main>
        {/* Hero */}
        <section className="px-6 pb-20 pt-40 md:pb-28 md:pt-48">
          <div className="mx-auto max-w-7xl">
            <p className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
              Our Programs
            </p>

            <h1 className="font-display max-w-6xl text-6xl leading-[0.9] uppercase sm:text-7xl md:text-8xl lg:text-9xl">
              Train With
              <span className="block text-[var(--accent)]">
                Purpose.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-relaxed text-[var(--muted)] md:text-lg">
              Whatever your fitness goal, find a training option that fits
              your needs and helps you keep moving forward.
            </p>
          </div>
        </section>

        {/* Programs */}
        <section className="border-t border-[var(--border)] px-6 py-20 md:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="border-t border-[var(--border)]">
              {programs.map((program) => (
                <article
                  key={program.number}
                  className="grid gap-8 border-b border-[var(--border)] py-10 md:grid-cols-[100px_1fr_1fr_auto] md:items-start md:gap-10 md:py-14"
                >
                  <span className="font-display text-3xl text-[var(--muted)]">
                    {program.number}
                  </span>

                  <div>
                    <h2 className="font-display text-4xl uppercase leading-none sm:text-5xl">
                      {program.title}
                    </h2>

                    <p className="mt-6 max-w-lg leading-relaxed text-[var(--muted)]">
                      {program.description}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--accent)]">
                      Ideal For
                    </p>

                    <p className="mt-3 max-w-sm leading-relaxed text-[var(--muted)]">
                      {program.idealFor}
                    </p>
                  </div>

                  <Link
                    href="/contact"
                    aria-label={`Ask about ${program.title}`}
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--border)] transition hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-black"
                  >
                    <ArrowUpRight size={20} />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Simple CTA */}
        <section className="bg-[var(--accent)] px-6 py-24 text-black md:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-4xl">
              <p className="mb-6 text-sm font-bold uppercase tracking-[0.2em]">
                Ready To Start?
              </p>

              <h2 className="font-display text-6xl uppercase leading-[0.9] sm:text-7xl md:text-8xl">
                Choose Your
                <span className="block">
                  Starting Point.
                </span>
              </h2>

              <p className="mt-8 max-w-lg leading-relaxed text-black/70">
                Get in touch with us to learn more about our programs,
                membership options, and how you can get started.
              </p>

              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-3 rounded-full bg-black px-7 py-4 font-semibold text-white transition hover:scale-105"
              >
                Contact Us
                <ArrowUpRight size={20} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
