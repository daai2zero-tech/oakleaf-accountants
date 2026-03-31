import type { Metadata } from "next";
import Link from "next/link";
import { firm, services, seo } from "@/data/siteContent";
import ServiceIcon from "@/components/ServiceIcon";

export const metadata: Metadata = {
  title: seo.services.title,
  description: seo.services.description,
};

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-charcoal py-20 text-offwhite md:py-28">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-brass-light">
            What We Offer
          </p>
          <h1 className="font-serif text-4xl font-bold md:text-5xl">
            Our Services
          </h1>
          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-offwhite/70">
            We provide a comprehensive range of chartered accountancy and
            advisory services, each tailored to the specific needs of our
            clients.
          </p>
        </div>
      </section>

      {/* Service details */}
      <section className="bg-offwhite py-20 md:py-28">
        <div className="mx-auto max-w-4xl space-y-20 px-6">
          {services.map((s, i) => (
            <article
              key={s.slug}
              id={s.slug}
              className="scroll-mt-24"
            >
              <div className="flex items-start gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-cream text-brass-dark">
                  <ServiceIcon name={s.icon} />
                </div>
                <div>
                  <h2 className="font-serif text-2xl font-bold md:text-3xl">
                    {s.title}
                  </h2>
                  <p className="mt-4 leading-relaxed text-slate">
                    {s.fullDescription}
                  </p>
                </div>
              </div>
              {i < services.length - 1 && (
                <hr className="mt-16 border-border" />
              )}
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border bg-cream py-16">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-serif text-2xl font-bold md:text-3xl">
            Not sure which service you need?
          </h2>
          <p className="mt-3 leading-relaxed text-slate">
            Get in touch and we will help you identify the right support for
            your situation.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="inline-block rounded bg-brass px-8 py-3.5 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-brass-dark"
            >
              Contact Us
            </Link>
            <a
              href={firm.phoneTel}
              className="inline-block text-sm text-brass-dark transition-colors hover:text-brass"
            >
              or call {firm.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
