"use client";

import { GeneratedImage_a53_about__cta_1 } from "../../components/generated-assets";

export default function AboutCta() {
  const openQuote = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("wlr:open-quote", { detail: { mode: "quote" } })
      );
    }
  };

  return (
    <section
      data-analytics-section="about-cta"
      aria-labelledby="about-cta-heading"
      className="wlr-bg-editorial-rules w-full bg-[var(--color-neutral-dark)] text-[var(--color-neutral-dark-foreground)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-[clamp(40px,3.75vw,80px)] lg:px-10">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,0.35fr)] md:gap-0">
          {/* Opaque light copy panel with centered text */}
          <div className="flex flex-col items-center justify-center rounded-xl bg-[var(--color-surface)] px-6 py-12 text-center md:rounded-r-none md:py-16">
            <p className="font-body text-sm font-semibold uppercase tracking-wide text-[var(--color-primary)]">
              Free, no-pressure estimates
            </p>
            <h2
              id="about-cta-heading"
              className="font-heading mt-3 text-3xl font-bold leading-tight text-[var(--color-foreground)] md:text-4xl"
            >
              Request an electrical estimate
            </h2>
            <p className="font-body mx-auto mt-4 max-w-[45ch] text-base font-normal leading-relaxed text-[var(--color-foreground)]">
              Tell us what you need done and where your home is located.
            </p>
            <button
              type="button"
              onClick={openQuote}
              data-open-quote
              data-track-label="about_request_estimate"
              className="mt-8 inline-flex items-center justify-center rounded-lg bg-[var(--color-primary)] px-8 py-3 text-[19px] font-bold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:outline-none motion-reduce:transition-none"
            >
              Request an Estimate
            </button>
            <p className="font-body mt-4 text-sm text-[var(--color-foreground)]">
              Prefer to write it out?{" "}
              <a
                href="/contact"
                data-track-label="about_cta_contact"
                className="font-semibold text-[var(--color-foreground)] underline underline-offset-4 hover:text-[var(--color-primary)]"
              >
                Use the contact form
              </a>
            </p>
          </div>

          {/* Narrow decorative jobsite photo rail (desktop only) */}
          <div
            aria-hidden="true"
            className="hidden min-h-[280px] overflow-hidden rounded-r-xl md:block"
          >
            <GeneratedImage_a53_about__cta_1 className="h-full w-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
