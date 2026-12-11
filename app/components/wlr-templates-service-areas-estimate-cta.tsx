"use client";

import Link from "next/link";

export default function WlrTemplatesServiceAreasEstimateCta() {
  const openQuote = () => {
    window.dispatchEvent(
      new CustomEvent("wlr:open-quote", { detail: { mode: "quote" } })
    );
  };

  return (
    <section
      data-analytics-section="area-estimate"
      aria-labelledby="area-estimate-heading"
      className="wlr-bg-editorial-rules w-full bg-[var(--primary)] text-[var(--primary-foreground)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-[clamp(40px,3.75vw,80px)] md:px-12">
        <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div className="max-w-2xl">
            <h2
              id="area-estimate-heading"
              className="font-heading text-3xl font-bold leading-tight text-[var(--primary-foreground)]"
            >
              Get an Estimate in Your Neighborhood
            </h2>
            <p className="mt-3 font-body text-base font-normal leading-relaxed text-[var(--primary-foreground)]">
              Tell us what needs installing, upgrading, or troubleshooting at
              your home. We serve Raleigh, Cary, Apex, and Wake Forest with
              licensed residential electrical work.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              data-open-quote
              data-track-label="area_estimate_request"
              onClick={openQuote}
              className="inline-flex min-h-[44px] items-center justify-center rounded-[8px] bg-white px-7 text-[19px] font-bold text-[var(--primary)] transition-opacity duration-200 hover:opacity-90 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Request an Estimate
            </button>
            <Link
              href="/contact"
              data-track-label="area_estimate_contact"
              className="inline-flex min-h-[44px] items-center text-[19px] font-bold text-white underline underline-offset-4 transition-opacity duration-200 hover:opacity-90 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Contact Copperline
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
