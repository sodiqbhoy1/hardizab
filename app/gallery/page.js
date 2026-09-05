import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footers";
import Navbar from "@/components/Navbar";
import { ArrowUpRight } from "lucide-react";

const images = [
  {
    src: "/images/gym-1.jpg",
    alt: "Gym training area",
  },
  {
    src: "/images/gym-2.jpg",
    alt: "Fitness equipment",
  },
  {
    src: "/images/gym-3.jpg",
    alt: "Strength training session",
  },
  {
    src: "/images/gym-4.jpg",
    alt: "Gym workout session",
  },
  {
    src: "/images/gym-5.jpg",
    alt: "Gym interior",
  },
  {
    src: "/images/gym-6.jpg",
    alt: "Fitness training",
  },
];

export const metadata = {
  title: "Gallery | YourGym",
  description:
    "Take a look inside YourGym and see our training environment, equipment, and fitness community.",
};

export default function GalleryPage() {
  return (
    <>
      <Navbar />

      <main>
        {/* Hero */}
        <section className="px-6 pb-20 pt-40 md:pb-28 md:pt-48">
          <div className="mx-auto max-w-7xl">
            <p className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
              Our Space
            </p>

            <h1 className="font-display max-w-6xl text-6xl leading-[0.9] uppercase sm:text-7xl md:text-8xl lg:text-9xl">
              See The
              <span className="block text-[var(--accent)]">
                Work.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-relaxed text-[var(--muted)] md:text-lg">
              Take a look inside our gym, our training environment, and the
              space where members come to work towards their goals.
            </p>
          </div>
        </section>

        {/* Gallery */}
        <section className="border-t border-[var(--border)] px-6 py-20 md:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {images.map((image, index) => (
                <div
                  key={image.src}
                  className={`group relative overflow-hidden rounded-2xl border border-[var(--border)] ${
                    index === 0
                      ? "sm:col-span-2 sm:row-span-2"
                      : ""
                  }`}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={1000}
                    height={1000}
                    className={`w-full object-cover transition duration-700 group-hover:scale-105 ${
                      index === 0
                        ? "h-[450px] sm:h-[650px]"
                        : "h-[300px] sm:h-[320px]"
                    }`}
                  />

                  <div className="absolute inset-0 bg-black/10 transition duration-500 group-hover:bg-black/0" />

                  <div className="absolute bottom-5 left-5 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-bold uppercase text-black">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-[var(--foreground)] px-6 py-24 text-[var(--background)] md:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
              <div className="max-w-4xl">
                <p className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-neutral-500">
                  Ready To Train?
                </p>

                <h2 className="font-display text-6xl uppercase leading-[0.9] sm:text-7xl md:text-8xl">
                  Don't Just
                  <span className="block text-neutral-500">
                    Watch.
                  </span>
                  Join Us.
                </h2>
              </div>

              <Link
                href="/contact"
                className="inline-flex w-fit items-center gap-3 rounded-full bg-[var(--accent)] px-7 py-4 font-semibold text-black transition hover:scale-105"
              >
                Get Started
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

