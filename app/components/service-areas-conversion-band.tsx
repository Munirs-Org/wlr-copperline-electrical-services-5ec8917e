"use client";

import Link from "next/link";

export default function ServiceAreasConversionBand() {
  return (
    <section
      data-analytics-section="service-areas-conversion-band"
      className="wlr-bg-editorial-rules bg-primary text-white py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-8">
          <div>
            <h2 className="font-heading text-balance text-3xl font-bold tracking-tight text-white">
              Tell Us What Your Home Needs
            </h2>
            <p className="mt-3 max-w-xl font-body text-base font-normal leading-relaxed text-white/90">
              Share your location and what you would like to install, upgrade,
              or troubleshoot.
            </p>
          </div>
          <div className="flex flex-col items-start gap-4 md:flex-row md:items-center">
            <button
              type="button"
              data-open-quote
              data-track-label="service_areas_request_estimate"
              className="inline-flex min-h-[48px] items-center justify-center whitespace-nowrap rounded-[8px] bg-white px-6 text-[19px] font-bold text-[var(--primary)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Request an Estimate
            </button>
            <Link
              href="/contact"
              data-track-label="service_areas_contact_us"
              className="inline-flex min-h-[48px] items-center whitespace-nowrap text-[19px] font-bold text-white underline underline-offset-4 transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
