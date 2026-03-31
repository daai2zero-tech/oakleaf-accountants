import Link from "next/link";
import { firm, services } from "@/data/siteContent";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-charcoal text-offwhite/70">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-3">
        {/* Brand */}
        <div>
          <p className="font-serif text-xl font-bold text-offwhite">
            Oakleaf
          </p>
          <p className="mt-1 text-xs uppercase tracking-[0.25em] text-brass-light">
            Chartered Accountants
          </p>
          <p className="mt-4 text-sm leading-relaxed">
            Professional accountancy services in
            <br />
            Derry / Londonderry, Northern Ireland.
          </p>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-offwhite">
            Services
          </h3>
          <ul className="space-y-2 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services#${s.slug}`}
                  className="transition-colors hover:text-brass-light"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-offwhite">
            Contact
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a
                href={firm.phoneTel}
                className="transition-colors hover:text-brass-light"
              >
                {firm.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${firm.email}`}
                className="transition-colors hover:text-brass-light"
              >
                {firm.email}
              </a>
            </li>
            <li>{firm.location}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-offwhite/10 px-6 py-6 text-center text-xs text-offwhite/40">
        &copy; {new Date().getFullYear()} {firm.name}. All rights reserved.
      </div>
    </footer>
  );
}
