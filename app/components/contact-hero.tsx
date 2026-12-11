import Link from "next/link";
import { GeneratedImage_a53_contact__hero_1 } from "../../components/generated-assets";

export default function ContactHero() {
  return (
    <section
      data-analytics-section="hero"
      aria-labelledby="contact-hero-heading"
      className="wlr-bg-editorial-rules relative w-full bg-[#f5f7f9] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="relative grid grid-cols-1 grid-rows-[auto_auto] gap-0">
          {/* Row 1: documentary photograph */}
          <div className="relative h-[300px] overflow-hidden rounded-[14px] border border-[#d5dde4] bg-[#ebeff3] sm:h-[340px] lg:h-[360px]">
            <GeneratedImage_a53_contact__hero_1 className="absolute inset-0 h-full w-full object-cover" />
            {/* directional scrim: left edge fading toward the clear subject on the right */}
            <div
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-[#0f1b26]/45 via-[#0f1b26]/15 to-transparent"
            />
          </div>

          {/* Row 2: broad opaque ground panel overlapping the photo's bottom edge */}
          <div className="relative z-10 -mt-16 rounded-[14px] border border-[#d5dde4] bg-white p-6 shadow-sm sm:-mt-20 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
              {/* Copy, left-aligned */}
              <div className="min-w-0">
                <p className="font-dm-sans text-sm font-medium text-[#0f1b26]">
                  Residential electrician serving the Triangle
                </p>
                <h1
                  id="contact-hero-heading"
                  className="mt-3 max-w-[20ch] text-balance font-space-grotesk text-[clamp(1.625rem,4vw,3.5rem)] font-bold leading-[1.05] tracking-tight text-[#0f1b26]"
                >
                  Contact Copperline Electrical Services
                </h1>
                <p className="mt-4 max-w-[48ch] font-dm-sans text-base font-normal leading-relaxed text-[#0f1b26]">
                  Tell us what you need for your home, from an EV charger
                  installation to an electrical repair.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    data-open-quote="Electrical Estimate"
                    data-quote-mode="quote"
                    data-track-label="hero_request_estimate"
                    className="inline-flex items-center justify-center rounded-[8px] bg-[var(--primary)] px-6 py-3 text-[19px] font-bold text-[var(--primary-foreground)] transition-transform duration-200 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0d79cb] focus-visible:ring-offset-2"
                  >
                    Request an Estimate
                  </button>
                  <Link
                    href="/electrical-services"
                    data-track-label="hero_explore_services"
                    className="inline-flex items-center gap-2 font-dm-sans text-base font-medium text-[#0f1b26] underline underline-offset-4 transition-colors hover:text-[#0d79cb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0d79cb] focus-visible:ring-offset-2"
                  >
                    <span aria-hidden="true">&rarr;</span>
                    Explore Electrical Services
                  </Link>
                </div>
              </div>

              {/* Quiet decorative circuit trace in the open right side */}
              <div
                aria-hidden="true"
                className="hidden min-h-[160px] items-center justify-end lg:flex"
              >
                <svg
                  viewBox="0 0 320 160"
                  fill="none"
                  className="h-40 w-full max-w-[320px]"
                  role="presentation"
                >
                  <path
                    d="M10 120 H120 V60 H210 V20 H310"
                    stroke="#0d79cb"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="10" cy="120" r="5" fill="#0d79cb" />
                  <circle cx="210" cy="20" r="5" fill="#0d79cb" />
                  <path
                    d="M60 150 H180"
                    stroke="#0d79cb"
                    strokeWidth="2"
                    strokeLinecap="round"
                    opacity="0.4"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
