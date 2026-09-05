import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const images = [
  {
    src: "/images/gym-1.jpg",
    alt: "Gym training environment",
  },
  {
    src: "/images/gym-2.jpg",
    alt: "Fitness equipment",
  },
  {
    src: "/images/gym-3.jpg",
    alt: "Strength training",
  },
  {
    src: "/images/gym-4.jpg",
    alt: "Gym workout session",
  },
];

export default function GalleryPreview() {
  return (
    <section className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
              Inside Our Space
            </p>

            <h2 className="font-display text-5xl leading-[0.95] uppercase sm:text-6xl md:text-7xl">
              Built For
              <span className="block text-[var(--accent)]">
                The Work.
              </span>
            </h2>
          </div>

          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 font-semibold transition hover:text-[var(--accent)]"
          >
            View Full Gallery
            <ArrowUpRight size={20} />
          </Link>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {/* Large Image */}
          <div className="group relative col-span-2 row-span-2 overflow-hidden rounded-2xl">
            <Image
              src={images[0].src}
              alt={images[0].alt}
              width={900}
              height={900}
              className="h-[400px] w-full object-cover transition duration-700 group-hover:scale-105 md:h-[620px]"
            />

            <div className="absolute inset-0 bg-black/20 transition group-hover:bg-black/0" />
          </div>

          {/* Small Images */}
          {images.slice(1).map((image) => (
            <div
              key={image.src}
              className="group relative overflow-hidden rounded-2xl"
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={600}
                height={600}
                className="h-[190px] w-full object-cover transition duration-700 group-hover:scale-105 md:h-[300px]"
              />

              <div className="absolute inset-0 bg-black/10 transition group-hover:bg-black/0" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}