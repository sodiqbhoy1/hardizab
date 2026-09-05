const stats = [
  {
    number: "500+",
    label: "Active Members",
  },
  {
    number: "5+",
    label: "Years of Experience",
  },
  {
    number: "10+",
    label: "Training Programs",
  },
  {
    number: "100%",
    label: "Commitment",
  },
];

export default function Stats() {
  return (
    <section className="border-y border-[var(--border)]">
      <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-[var(--border)] md:grid-cols-4 md:divide-y-0">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col items-center justify-center px-6 py-10 text-center md:py-14"
          >
            <h2 className="font-display text-4xl uppercase text-[var(--accent)] sm:text-5xl">
              {stat.number}
            </h2>

            <p className="mt-2 text-xs uppercase tracking-widest text-[var(--muted)] sm:text-sm">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}