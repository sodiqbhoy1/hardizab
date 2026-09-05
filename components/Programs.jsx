import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const programs = [
  {
    number: "01",
    title: "Strength Training",
    description:
      "Build power, improve endurance, and develop a stronger version of yourself.",
  },
  {
    number: "02",
    title: "Personal Training",
    description:
      "Get expert guidance and a personalized training plan built around your goals.",
  },
  {
    number: "03",
    title: "Body Transformation",
    description:
      "Stay consistent with structured workouts designed to help you achieve real results.",
  },
  {
    number: "04",
    title: "Fitness & Cardio",
    description:
      "Improve your stamina, mobility, and overall fitness at your own pace.",
  },
];

export default function Programs() {
  return (
    <section className="border-t border-[var(--border)] px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
              What We Offer
            </p>

            <h2 className="font-display text-5xl leading-[0.95] uppercase sm:text-6xl md:text-7xl">
              Train With
              <span className="block text-[var(--accent)]">
                Purpose.
              </span>
            </h2>
          </div>

          <p className="max-w-md leading-relaxed text-[var(--muted)]">
            Whether you're just getting started or pushing for your next level,
            we have the right environment and training for your fitness goals.
          </p>
        </div>

        {/* Programs */}
        <div className="border-t border-[var(--border)]">
          {programs.map((program) => (
            <div
              key={program.number}
              className="group grid gap-6 border-b border-[var(--border)] py-8 transition md:grid-cols-[100px_1fr_1fr_auto] md:items-center md:gap-10 md:py-10"
            >
              {/* Number */}
              <span className="font-display text-2xl text-[var(--muted)]">
                {program.number}
              </span>

              {/* Title */}
              <h3 className="font-display text-3xl uppercase transition group-hover:text-[var(--accent)] md:text-4xl">
                {program.title}
              </h3>

              {/* Description */}
              <p className="max-w-md leading-relaxed text-[var(--muted)]">
                {program.description}
              </p>

              {/* Arrow */}
              <Link
                href="/programs"
                aria-label={`Learn more about ${program.title}`}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--border)] transition group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-black"
              >
                <ArrowUpRight size={20} />
              </Link>
            </div>
          ))}
        </div>

        {/* Bottom Link */}
        <div className="mt-10">
          <Link
            href="/programs"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 font-semibold text-black transition hover:scale-105"
          >
            View All Programs
            <ArrowUpRight size={18} />
          </Link>
        </div>

      </div>
    </section>
  );
}