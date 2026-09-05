
import Link from "next/link";
import Footer from "@/components/Footers";
import Navbar from "@/components/Navbar";
import {
  ArrowUpRight,
  MapPin,
  Phone,
  Clock,

} from "lucide-react";
import { FaFacebook, FaInstagram } from "react-icons/fa";

export const metadata = {
  title: "Contact | YourGym",
  description:
    "Get in touch with YourGym to learn more about membership, training programs, and how to get started.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <main>
        {/* Hero */}
        <section className="px-6 pb-20 pt-40 md:pb-28 md:pt-48">
          <div className="mx-auto max-w-7xl">
            <p className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
              Get In Touch
            </p>

            <h1 className="font-display max-w-6xl text-6xl leading-[0.9] uppercase sm:text-7xl md:text-8xl lg:text-9xl">
              Let's Get
              <span className="block text-[var(--accent)]">
                You Moving.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-relaxed text-[var(--muted)] md:text-lg">
              Ready to start your fitness journey? Reach out to us to learn
              more about our gym, programs, membership, and training options.
            </p>
          </div>
        </section>

        {/* Contact Information */}
        <section className="border-t border-[var(--border)] px-6 py-20 md:py-28">
          <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2 lg:gap-24">
            {/* Contact details */}
            <div>
              <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                Contact Information
              </p>

              <h2 className="font-display text-5xl uppercase leading-[0.95] sm:text-6xl">
                Come Train
                <span className="block text-[var(--accent)]">
                  With Us.
                </span>
              </h2>

              <div className="mt-12 space-y-8">
                <div className="flex gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[var(--border)]">
                    <MapPin
                      size={20}
                      className="text-[var(--accent)]"
                    />
                  </div>

                  <div>
                    <h3 className="font-semibold uppercase">
                      Location
                    </h3>
                    <p className="mt-2 leading-relaxed text-[var(--muted)]">
                      Your Gym Address
                      <br />
                      Your City, Nigeria
                    </p>
                  </div>
                </div>

                <div className="flex gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[var(--border)]">
                    <Phone
                      size={20}
                      className="text-[var(--accent)]"
                    />
                  </div>

                  <div>
                    <h3 className="font-semibold uppercase">
                      Phone
                    </h3>
                    <a
                      href="tel:+2340000000000"
                      className="mt-2 block text-[var(--muted)] transition hover:text-[var(--accent)]"
                    >
                      +234 XXX XXX XXXX
                    </a>
                  </div>
                </div>

                <div className="flex gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[var(--border)]">
                    <Clock
                      size={20}
                      className="text-[var(--accent)]"
                    />
                  </div>

                  <div>
                    <h3 className="font-semibold uppercase">
                      Opening Hours
                    </h3>
                    <p className="mt-2 leading-relaxed text-[var(--muted)]">
                      Monday – Saturday
                      <br />
                      6:00 AM – 10:00 PM
                    </p>
                  </div>
                </div>
              </div>

              {/* Social links */}
              <div className="mt-12 flex gap-3">
                <a
                  href="#"
                  aria-label="Instagram"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] transition hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-black"
                >
                  <FaInstagram size={18} />
                </a>

                <a
                  href="#"
                  aria-label="Facebook"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] transition hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-black"
                >
                  <FaFacebook size={18} />
                </a>
              </div>
            </div>

            {/* Contact action */}
            <div className="flex items-center">
              <div className="w-full rounded-2xl border border-[var(--border)] bg-[var(--card)] p-8 md:p-12">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                  Ready To Start?
                </p>

                <h2 className="mt-6 font-display text-4xl uppercase leading-none sm:text-5xl">
                  Your Stronger
                  <span className="block text-[var(--accent)]">
                    Self Starts Here.
                  </span>
                </h2>

                <p className="mt-6 leading-relaxed text-[var(--muted)]">
                  Give us a call or send us a message to find out more about
                  membership and our available training programs.
                </p>

                <a
                  href="tel:+2340000000000"
                  className="mt-8 inline-flex items-center gap-3 rounded-full bg-[var(--accent)] px-7 py-4 font-semibold text-black transition hover:scale-105"
                >
                  Call Us
                  <Phone size={20} />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* WhatsApp CTA */}
        <section className="bg-[var(--accent)] px-6 py-20 text-black md:py-28">
          <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em]">
                Have Questions?
              </p>

              <h2 className="mt-4 font-display text-5xl uppercase leading-none sm:text-6xl md:text-7xl">
                Let's Talk.
              </h2>
            </div>

            <a
              href="https://wa.me/2340000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-3 rounded-full bg-black px-7 py-4 font-semibold text-white transition hover:scale-105"
            >
              Chat On WhatsApp
              <ArrowUpRight size={20} />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}