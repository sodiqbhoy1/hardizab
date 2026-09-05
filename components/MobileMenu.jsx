"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Programs", href: "/programs" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact", href: "/contact" },
];

export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => {
    setOpen(false);
  };

  return (
    <div className="md:hidden">
      {/* Menu Button */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
        className="relative z-[60] flex h-10 w-10 items-center justify-center"
      >
        {open ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Navigation */}
      {open && (
        <div className="fixed inset-x-0 top-[73px] z-50 border-b border-[var(--border)] bg-[#111111]">
          <nav className="mx-auto flex max-w-7xl flex-col px-6 py-8">
            {navigation.map((item, index) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={closeMenu}
                className="flex items-center justify-between border-b border-[var(--border)] py-5 text-2xl font-semibold uppercase"
              >
                <span>{item.name}</span>

                <ArrowUpRight
                  size={22}
                  className="text-[var(--accent)]"
                />
              </Link>
            ))}

            <Link
              href="/contact"
              onClick={closeMenu}
              className="mt-6 flex items-center justify-center rounded-full bg-[var(--accent)] px-6 py-4 font-bold text-black"
            >
              Join Now
            </Link>
          </nav>
        </div>
      )}
    </div>
  );
}