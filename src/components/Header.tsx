"use client";

import Link from "next/link";
import { useState } from "react";
import { firm } from "@/data/siteContent";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="bg-charcoal text-offwhite">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        {/* Logo / Brand */}
        <Link href="/" className="group flex flex-col leading-tight">
          <span className="font-serif text-xl font-bold tracking-wide text-offwhite md:text-2xl">
            Oakleaf
          </span>
          <span className="text-[0.65rem] uppercase tracking-[0.25em] text-brass-light">
            Chartered Accountants
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm tracking-wide text-offwhite/80 transition-colors hover:text-brass-light"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={firm.phoneTel}
            className="rounded border border-brass/40 px-4 py-2 text-sm text-brass-light transition-colors hover:bg-brass/10"
          >
            {firm.phone}
          </a>
        </nav>

        {/* Mobile burger */}
        <button
          type="button"
          className="flex flex-col gap-1.5 md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          <span
            className={`block h-0.5 w-6 bg-offwhite transition-transform ${mobileOpen ? "translate-y-2 rotate-45" : ""}`}
          />
          <span
            className={`block h-0.5 w-6 bg-offwhite transition-opacity ${mobileOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block h-0.5 w-6 bg-offwhite transition-transform ${mobileOpen ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <nav
          className="border-t border-offwhite/10 px-6 pb-6 md:hidden"
          aria-label="Mobile"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block py-3 text-offwhite/80 transition-colors hover:text-brass-light"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <a
            href={firm.phoneTel}
            className="mt-2 inline-block rounded border border-brass/40 px-4 py-2 text-sm text-brass-light"
          >
            {firm.phone}
          </a>
        </nav>
      )}
    </header>
  );
}
