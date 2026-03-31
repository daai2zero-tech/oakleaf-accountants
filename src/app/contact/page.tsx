"use client";

import { useState, type FormEvent } from "react";
import { firm, seo } from "@/data/siteContent";

// Note: metadata export requires a server component, so we add a head via metadata API in a separate file.
// For client component pages we set the title via document title in useEffect or a separate layout.

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: Wire up to a form backend (Formspree, Netlify Forms, or a Next.js API route).
    setSubmitted(true);
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-charcoal py-20 text-offwhite md:py-28">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-brass-light">
            Get in Touch
          </p>
          <h1 className="font-serif text-4xl font-bold md:text-5xl">
            Contact Us
          </h1>
          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-offwhite/70">
            We are always happy to hear from you. Whether you have a question
            about our services or want to arrange an initial conversation, reach
            out using the details below.
          </p>
        </div>
      </section>

      <section className="bg-offwhite py-20 md:py-28">
        <div className="mx-auto grid max-w-5xl gap-16 px-6 md:grid-cols-2">
          {/* Contact details */}
          <div>
            <h2 className="font-serif text-2xl font-bold">Contact Details</h2>

            <dl className="mt-8 space-y-6 text-charcoal-light">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-widest text-brass-dark">
                  Phone
                </dt>
                <dd className="mt-1">
                  <a
                    href={firm.phoneTel}
                    className="text-lg transition-colors hover:text-brass-dark"
                  >
                    {firm.phone}
                  </a>
                </dd>
              </div>

              <div>
                <dt className="text-xs font-semibold uppercase tracking-widest text-brass-dark">
                  Email
                </dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${firm.email}`}
                    className="text-lg transition-colors hover:text-brass-dark"
                  >
                    {firm.email}
                  </a>
                </dd>
              </div>

              <div>
                <dt className="text-xs font-semibold uppercase tracking-widest text-brass-dark">
                  Location
                </dt>
                <dd className="mt-1 text-lg">{firm.location}</dd>
              </div>

              {/* TODO: Add verified office hours once confirmed */}
            </dl>

            <div className="mt-10 rounded-lg border border-border bg-cream p-6">
              <p className="text-sm leading-relaxed text-slate">
                Prefer to speak in person? Call us to arrange a convenient time
                for a meeting at our office.
              </p>
            </div>
          </div>

          {/* Contact form */}
          <div>
            <h2 className="font-serif text-2xl font-bold">Send a Message</h2>

            {submitted ? (
              <div className="mt-8 rounded-lg border border-green-accent/20 bg-green-accent/5 p-8 text-center">
                <p className="font-serif text-xl font-semibold text-green-accent">
                  Thank you for your message
                </p>
                <p className="mt-2 text-sm text-slate">
                  We will be in touch shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-1.5 block text-sm font-medium"
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full rounded border border-border bg-white px-4 py-3 text-sm transition-colors focus:border-brass focus:outline-none focus:ring-1 focus:ring-brass"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-sm font-medium"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full rounded border border-border bg-white px-4 py-3 text-sm transition-colors focus:border-brass focus:outline-none focus:ring-1 focus:ring-brass"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="mb-1.5 block text-sm font-medium"
                  >
                    Phone Number{" "}
                    <span className="text-slate">(optional)</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="w-full rounded border border-border bg-white px-4 py-3 text-sm transition-colors focus:border-brass focus:outline-none focus:ring-1 focus:ring-brass"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-1.5 block text-sm font-medium"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    className="w-full resize-y rounded border border-border bg-white px-4 py-3 text-sm transition-colors focus:border-brass focus:outline-none focus:ring-1 focus:ring-brass"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded bg-brass px-6 py-3.5 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-brass-dark sm:w-auto"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
