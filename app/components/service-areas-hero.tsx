import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GeneratedImage_a53_service_areas__hero_1 } from "../../components/generated-assets";

export default function ServiceAreasHero() {
  return (
    <section
      data-analytics-section="hero"
      className="wlr-bg-editorial-rules relative isolate w-full overflow-hidden bg-[#0f1b26]"
    >
      {/* Full-bleed photograph background layer */}
      <div className="absolute inset-0">
        <GeneratedImage_a53_service_areas__hero_1 className="absolute inset-0 h-full w-full object-cover" />
        {/* Ink scrim strongest at the lower left, fading toward the upper right */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-tr from-[#0f1b26]/95 via-[#0f1b26]/55 to-[#0f1b26]/10"
        />
      </div>

      {/* Subtle aria-hidden circuit trace, outside the text block */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 200"
        fill="none"
        className="pointer-events-none absolute bottom-10 right-6 hidden h-40 w-[480px] opacity-40 lg:block"
      >
        <path
          d="M0 160 H180 L210 130 H330 L360 100 H520"
          stroke="#0d79cb"
          strokeWidth="2"
        />
        <circle cx="180" cy="160" r="4" fill="#0d79cb" />
        <circle cx="330" cy="130" r="4" fill="#0d79cb" />
        <circle cx="520" cy="100" r="4" fill="#0d79cb" />
      </svg>

      <div className="relative z-10 mx-auto flex min-h-[85svh] max-w-7xl items-end px-6 py-[clamp(40px,3.75vw,80px)] md:px-12">
        <div className="max-w-2xl">
          <p className="font-body text-sm font-medium tracking-wide text-white">
            Copperline Electrical Services
          </p>
          <h1 className="font-heading mt-3 max-w-[18ch] text-balance text-[clamp(1.625rem,4.2vw,3.75rem)] font-bold leading-[1.06] tracking-tight text-white">
            Residential Electrician Service Areas
          </h1>
          <p className="font-body mt-4 max-w-[42ch] text-base font-normal leading-relaxed text-white">
            Licensed residential electrical work for homeowners in Raleigh,
            Cary, Apex, and Wake Forest, NC.
          </p>
          <div className="mt-8 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-8">
            <button
              type="button"
              data-open-quote="Residential Electrical Estimate"
              data-quote-mode="quote"
              data-track-label="hero_request_estimate"
              className="inline-flex min-h-[44px] items-center justify-center rounded-[8px] bg-[var(--primary)] px-7 py-3 text-[19px] font-bold text-[var(--primary-foreground)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f1b26]"
            >
              Request an Estimate
            </button>
            <Link
              href="/service-areas"
              data-track-label="hero_explore_coverage"
              className="inline-flex min-h-[44px] items-center gap-2 text-[15px] font-medium text-white underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f1b26]"
            >
              Explore Service Coverage
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
