import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { firm, services, whyChooseUs, seo } from "@/data/siteContent";
import ServiceIcon from "@/components/ServiceIcon";

export const metadata: Metadata = {
  title: seo.home.title,
  description: seo.home.description,
};

function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: firm.name,
    description: seo.home.description,
    telephone: firm.phone,
    email: firm.email,
    areaServed: {
      "@type": "City",
      name: "Derry / Londonderry",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Derry / Londonderry",
      addressRegion: "Northern Ireland",
      addressCountry: "GB",
    },
    priceRange: "$$",
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default function HomePage() {
  return (
    <>
      <LocalBusinessSchema />

      {/* ── Hero ────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-charcoal text-offwhite">
        {/* Background image */}
        <Image
          src="/images/hero.jpg"
          alt=""
          fill
          priority
          className="object-cover opacity-20"
          sizes="100vw"
        />
        {/* Gradient overlay for text legibility */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-charcoal/60 via-charcoal/40 to-charcoal/80" />

        <div className="relative mx-auto max-w-5xl px-6 py-28 text-center md:py-40">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-brass-light">
            Chartered Accountants &middot; Derry / Londonderry
          </p>
          <h1 className="font-serif text-4xl font-bold leading-tight md:text-6xl">
            Precision, integrity
            <br className="hidden sm:block" />{" "}
            &amp; trusted advice
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-offwhite/70 md:text-xl">
            Oakleaf Chartered Accountants delivers clear, reliable accountancy
            services to businesses and individuals across the North West of
            Northern Ireland.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="inline-block rounded bg-brass px-8 py-3.5 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-brass-dark"
            >
              Get in Touch
            </Link>
            <a
              href={firm.phoneTel}
              className="inline-block rounded border border-offwhite/20 px-8 py-3.5 text-sm tracking-wide text-offwhite/80 transition-colors hover:border-brass-light hover:text-brass-light"
            >
              Call {firm.phone}
            </a>
          </div>
        </div>
      </section>

      {/* ── Services overview ──────────────────────── */}
      <section className="bg-offwhite py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-center text-xs font-medium uppercase tracking-[0.3em] text-brass-dark">
            What We Do
          </p>
          <h2 className="mt-3 text-center font-serif text-3xl font-bold md:text-4xl">
            Our Services
          </h2>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/services#${s.slug}`}
                className="group relative flex min-h-[280px] flex-col items-center justify-center overflow-hidden rounded-lg text-center"
              >
                {/* Background photo */}
                <Image
                  src={s.image}
                  alt=""
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                />
                {/* Dark overlay */}
                <div className="absolute inset-0 bg-charcoal/70 transition-colors group-hover:bg-charcoal/60" />

                {/* Content */}
                <div className="relative z-10 flex flex-col items-center px-6 py-10">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-brass/30 bg-charcoal/50 text-brass-light">
                    <ServiceIcon name={s.icon} />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-offwhite">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-offwhite/60">
                    {s.shortDescription}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Trust / reputation ─────────────────────── */}
      <section className="border-y border-border bg-cream py-16">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <div className="mb-4 flex items-center justify-center gap-1 text-brass">
            {Array.from({ length: 5 }).map((_, i) => (
              <svg
                key={i}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-5 w-5"
              >
                <path
                  fillRule="evenodd"
                  d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z"
                  clipRule="evenodd"
                />
              </svg>
            ))}
          </div>
          <p className="font-serif text-xl font-semibold md:text-2xl">
            {firm.reviewSignal}
          </p>
          <p className="mt-2 text-sm text-slate">
            Based on independent Google reviews
          </p>
        </div>
      </section>

      {/* ── Why choose us ──────────────────────────── */}
      <section className="bg-offwhite py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-center text-xs font-medium uppercase tracking-[0.3em] text-brass-dark">
            The Oakleaf Difference
          </p>
          <h2 className="mt-3 text-center font-serif text-3xl font-bold md:text-4xl">
            Why Choose Us
          </h2>
          <div className="mt-14 grid gap-10 sm:grid-cols-2">
            {whyChooseUs.map((item) => (
              <div key={item.title}>
                <h3 className="font-serif text-lg font-semibold">
                  {item.title}
                </h3>
                <p className="mt-2 leading-relaxed text-slate">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────── */}
      <section className="bg-green-accent py-20 text-offwhite md:py-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-serif text-3xl font-bold md:text-4xl">
            Ready to talk?
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-offwhite/70">
            Whether you need year-end accounts prepared, tax advice, or simply
            want a conversation about your business finances, we are here to
            help.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="inline-block rounded bg-brass px-8 py-3.5 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-brass-light"
            >
              Contact Us
            </Link>
            <a
              href={`mailto:${firm.email}`}
              className="inline-block rounded border border-offwhite/20 px-8 py-3.5 text-sm tracking-wide text-offwhite/80 transition-colors hover:border-offwhite/40"
            >
              {firm.email}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
