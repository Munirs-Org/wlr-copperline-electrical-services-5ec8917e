"use client";

import Link from "next/link";
import { ArrowRight, Zap } from "lucide-react";

export default function ElectricalServicesPhotoCta() {
  function openQuote() {
    window.dispatchEvent(
      new CustomEvent("wlr:open-quote", { detail: { mode: "quote" } })
    );
  }

  return (
    <section
      data-analytics-section="electrical-services-photo-cta"
      aria-labelledby="electrical-estimate-cta-heading"
      className="wlr-bg-editorial-rules w-full bg-[var(--primary)] text-[var(--primary-foreground)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-[clamp(40px,3.75vw,80px)] md:px-12">
        <div className="grid grid-cols-1 gap-0 overflow-hidden rounded-[var(--radius-lg,14px)] border border-white/20 md:grid-cols-[5fr_7fr]">
          {/* Opaque light copy panel */}
          <div className="flex flex-col justify-center gap-5 bg-[var(--surface)] p-8 text-[var(--foreground)] md:p-12">
            <p className="font-body text-sm font-medium uppercase tracking-wide text-[var(--primary)]">
              Free, no-pressure estimates
            </p>
            <h2
              id="electrical-estimate-cta-heading"
              className="font-heading text-3xl font-bold leading-tight"
            >
              Request an Electrical Estimate
            </h2>
            <p className="font-body text-base font-normal leading-relaxed text-[var(--foreground)]/80">
              Tell Copperline what you want to install, upgrade, or
              troubleshoot. We will follow up with a clear scope and a
              straightforward estimate for your home.
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={openQuote}
                data-open-quote
                data-track-label="electrical_services_request_estimate"
                className="inline-flex items-center gap-2 rounded-[var(--radius-button,8px)] bg-[var(--primary)] px-6 py-3 text-[19px] font-bold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
              >
                Request an Estimate
                <ArrowRight aria-hidden="true" className="h-5 w-5" />
              </button>
              <Link
                href="/contact"
                data-track-label="electrical_services_contact"
                className="font-body text-base font-medium text-[var(--foreground)] underline underline-offset-4 hover:text-[var(--primary)]"
              >
                Prefer to send a message?
              </Link>
            </div>
          </div>

          {/* Decorative equipment panel, no text over it */}
          <div
            aria-hidden="true"
            className="relative min-h-[220px] border-t border-white/20 bg-[var(--neutral-dark)] md:border-l md:border-t-0"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(13,121,203,0.45),transparent_60%)]" />
            <div className="absolute inset-0 grid grid-cols-3">
              <div className="border-r border-white/10" />
              <div className="border-r border-white/10" />
              <div />
            </div>
            <div className="absolute bottom-6 left-6 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--primary)]">
              <Zap aria-hidden="true" className="h-7 w-7 text-white" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
