import {
  Dumbbell,
  Users,
  Trophy,
  HeartPulse,
} from "lucide-react";

const features = [
  {
    icon: Dumbbell,
    number: "01",
    title: "Quality Equipment",
    description:
      "Train with reliable equipment designed to support your fitness journey.",
  },
  {
    icon: Users,
    number: "02",
    title: "Supportive Community",
    description:
      "Join a motivating environment where everyone is focused on becoming better.",
  },
  {
    icon: Trophy,
    number: "03",
    title: "Result Driven",
    description:
      "Stay consistent, challenge yourself, and work towards measurable fitness goals.",
  },
  {
    icon: HeartPulse,
    number: "04",
    title: "For Every Level",
    description:
      "Whether you're a beginner or experienced athlete, there's a place for you.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-[var(--foreground)] px-6 py-24 text-[var(--background)] md:py-32">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="max-w-3xl">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-neutral-500">
            Why Choose Us
          </p>

          <h2 className="font-display text-5xl leading-[0.95] uppercase sm:text-6xl md:text-7xl">
            Everything You Need
            <span className="block text-neutral-500">
              To Go Further.
            </span>
          </h2>
        </div>

        {/* Features */}
        <div className="mt-16 grid gap-px bg-neutral-300 md:grid-cols-2">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.number}
                className="group bg-[var(--foreground)] p-8 transition hover:bg-[var(--accent)] md:p-10"
              >
                <div className="flex items-start justify-between">
                  <Icon
                    size={32}
                    strokeWidth={1.5}
                  />

                  <span className="font-display text-2xl text-neutral-400 group-hover:text-black">
                    {feature.number}
                  </span>
                </div>

                <div className="mt-16">
                  <h3 className="font-display text-3xl uppercase md:text-4xl">
                    {feature.title}
                  </h3>

                  <p className="mt-4 max-w-sm leading-relaxed text-neutral-500 group-hover:text-black/70">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}