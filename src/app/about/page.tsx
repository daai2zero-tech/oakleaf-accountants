import type { Metadata } from "next";
import Link from "next/link";
import { aboutContent, firm, seo, whyChooseUs } from "@/data/siteContent";

export const metadata: Metadata = {
  title: seo.about.title,
  description: seo.about.description,
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-charcoal py-20 text-offwhite md:py-28">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-brass-light">
            About the Firm
          </p>
          <h1 className="font-serif text-4xl font-bold md:text-5xl">
            {aboutContent.headline}
          </h1>
        </div>
      </section>

      {/* Body */}
      <section className="bg-offwhite py-20 md:py-28">
        <div className="mx-auto max-w-3xl space-y-8 px-6 text-lg leading-relaxed text-charcoal-light">
          <p>{aboutContent.intro}</p>
          <p>{aboutContent.approach}</p>
          <p>{aboutContent.commitment}</p>
        </div>
      </section>

      {/* Values */}
      <section className="border-y border-border bg-cream py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-center font-serif text-2xl font-bold md:text-3xl">
            Our Principles
          </h2>
          <div className="mt-12 grid gap-10 sm:grid-cols-2">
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

      {/* CTA */}
      <section className="bg-offwhite py-16">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-serif text-2xl font-bold">
            Want to work with us?
          </h2>
          <p className="mt-3 text-slate">
            We would be happy to discuss how we can support you or your
            business.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-block rounded bg-brass px-8 py-3.5 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-brass-dark"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}
