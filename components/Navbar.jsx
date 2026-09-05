import Link from "next/link";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-[var(--border)] bg-[#111111]/90 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        {/* Logo */}
        <Link
          href="/"
          className="text-xl font-bold uppercase tracking-tight"
        >
          YOUR<span className="text-[var(--accent)]">GYM</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <Link
            href="/"
            className="transition hover:text-[var(--accent)]"
          >
            Home
          </Link>

          <Link
            href="/about"
            className="transition hover:text-[var(--accent)]"
          >
            About
          </Link>

          <Link
            href="/programs"
            className="transition hover:text-[var(--accent)]"
          >
            Programs
          </Link>

          <Link
            href="/gallery"
            className="transition hover:text-[var(--accent)]"
          >
            Gallery
          </Link>

          <Link
            href="/contact"
            className="rounded-full bg-[var(--accent)] px-5 py-2.5 font-semibold text-black transition hover:scale-105"
          >
            Join Now
          </Link>
        </div>

        {/* Mobile Navigation */}
        <MobileMenu />

      </nav>
    </header>
  );
}