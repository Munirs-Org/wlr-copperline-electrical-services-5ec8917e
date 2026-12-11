"use client";

import { GeneratedImage_a53_home_photo_cta } from "../../components/generated-assets";

export default function HomePhotoCta() {
  return (
    <section
      data-analytics-section="home-photo-cta"
      aria-labelledby="home-photo-cta-heading"
      className="wlr-bg-editorial-rules relative w-full bg-[var(--color-neutral-dark)] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
          {/* Opaque light copy panel on the left */}
          <div className="relative z-10 rounded-[var(--radius-lg,14px)] border border-[var(--color-border)] bg-[var(--color-surface)] p-8 md:p-10">
            <h2
              id="home-photo-cta-heading"
              className="font-heading text-3xl font-bold leading-tight text-[var(--color-foreground)] lg:text-4xl"
            >
              Tell Us What You Need
            </h2>
            <p className="mt-4 font-body text-base leading-relaxed text-[var(--color-foreground)]">
              Describe your project or the electrical problem you want help
              with.
            </p>
            <div className="mt-8">
              <button
                type="button"
                data-open-quote
                data-track-label="home_closing_request_estimate"
                onClick={() => {
                  window.dispatchEvent(
                    new CustomEvent("wlr:open-quote", {
                      detail: { mode: "quote" },
                    })
                  );
                }}
                className="inline-flex items-center justify-center rounded-[var(--radius-button,8px)] bg-[var(--color-primary)] px-7 py-3.5 text-[19px] font-bold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2"
              >
                Request an Estimate
              </button>
            </div>
          </div>

          {/* Photographic band with equipment focal point on the right */}
          <div className="relative min-h-[240px] overflow-hidden rounded-[var(--radius-lg,14px)] md:min-h-[360px]">
            <GeneratedImage_a53_home_photo_cta className="h-full w-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
