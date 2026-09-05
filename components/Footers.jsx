import Link from "next/link";
import {
  
  Phone,
  MapPin,
  Clock,
} from "lucide-react";
import { FaFacebook, FaInstagram } from "react-icons/fa";

const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Programs", href: "/programs" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] px-6">
      <div className="mx-auto max-w-7xl py-16 md:py-20">

        {/* Top */}
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="text-2xl font-bold uppercase tracking-tight"
            >
              YOUR<span className="text-[var(--accent)]">GYM</span>
            </Link>

            <p className="mt-6 max-w-md leading-relaxed text-[var(--muted)]">
              A place to build strength, improve your fitness, and become
              the strongest version of yourself.
            </p>

            {/* Socials */}
            <div className="mt-8 flex gap-3">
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

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest">
              Navigation
            </h3>

            <nav className="mt-6 flex flex-col gap-3">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="w-fit text-[var(--muted)] transition hover:text-[var(--accent)]"
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest">
              Contact
            </h3>

            <div className="mt-6 space-y-5 text-sm text-[var(--muted)]">

              <div className="flex gap-3">
                <MapPin
                  size={18}
                  className="mt-0.5 shrink-0 text-[var(--accent)]"
                />
                <span>
                  Your Gym Address
                  <br />
                  Your City, Nigeria
                </span>
              </div>

              <div className="flex gap-3">
                <Phone
                  size={18}
                  className="shrink-0 text-[var(--accent)]"
                />
                <span>+234 XXX XXX XXXX</span>
              </div>

              <div className="flex gap-3">
                <Clock
                  size={18}
                  className="shrink-0 text-[var(--accent)]"
                />
                <span>
                  Mon – Sat
                  <br />
                  6:00 AM – 10:00 PM
                </span>
              </div>

            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="mt-16 flex flex-col gap-4 border-t border-[var(--border)] pt-6 text-sm text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} YOURGYM. All rights reserved.
          </p>

          <p>
            Built with passion.
          </p>
        </div>

      </div>
    </footer>
  );
}