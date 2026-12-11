import {
  GeneratedImage_a53_home__hero_1,
  GeneratedImage_a53_home__hero_2,
  GeneratedImage_a53_home__hero_3,
} from "../../components/generated-assets";

export default function HomeHero() {
  return (
    <section
      data-analytics-section="hero"
      aria-labelledby="home-hero-heading"
      className="wlr-bg-editorial-rules bg-background py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.25fr)] lg:items-center lg:gap-12 lg:min-h-[calc(85svh-var(--site-header-height))]">
          {/* Copy column */}
          <div className="min-w-0">
            <p className="font-body font-medium text-sm text-[#0d79cb]">
              Licensed Residential Electrician
            </p>
            <h1
              id="home-hero-heading"
              className="mt-3 font-heading font-bold text-[clamp(1.875rem,3.6vw,3.5rem)] leading-[1.04] tracking-tight text-[#0f1b26]"
            >
              Residential Electrician in Raleigh
            </h1>
            <p className="mt-4 font-body text-base lg:text-lg leading-relaxed text-[#0f1b26] max-w-[40ch]">
              Licensed electrical upgrades, installations, and troubleshooting
              for homes in Raleigh, Cary, Apex, and Wake Forest.
            </p>
            <div className="mt-6">
              <button
                type="button"
                data-open-quote="Residential Electrical Estimate"
                data-quote-mode="quote"
                data-track-label="hero_request_estimate"
                className="inline-flex min-h-11 items-center justify-center rounded-[8px] bg-[var(--color-primary,#0d79cb)] px-6 text-[19px] font-bold text-[var(--color-primary-foreground,#ffffff)] focus-visible:ring-2 focus-visible:ring-[#0d79cb] focus-visible:ring-offset-2 transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                Request an Estimate
              </button>
            </div>
            {/* Restrained circuit line */}
            <svg
              aria-hidden="true"
              viewBox="0 0 320 40"
              fill="none"
              className="mt-8 hidden h-10 w-72 text-[#0d79cb] sm:block"
            >
              <path
                d="M2 30 H90 L110 10 H200 L214 24 H318"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <circle cx="2" cy="30" r="3" fill="currentColor" />
              <circle cx="318" cy="24" r="3" fill="currentColor" />
            </svg>
          </div>

          {/* Three-frame bento mosaic */}
          <div className="grid min-w-0 grid-cols-2 grid-rows-2 gap-1.5">
            {/* Left column: room-wide panel context (top), tight equipment detail (bottom) */}
            <div className="relative min-h-[160px] overflow-hidden rounded-[12px] border border-[#d5dde4] bg-[#ebeff3] sm:min-h-[200px]">
              <GeneratedImage_a53_home__hero_2 className="absolute inset-0 h-full w-full object-cover" />
            </div>
            <div className="relative row-span-2 min-h-[240px] overflow-hidden rounded-[12px] border border-[#d5dde4] bg-[#ebeff3] sm:min-h-[340px]">
              <GeneratedImage_a53_home__hero_1 className="absolute inset-0 h-full w-full object-cover" />
            </div>
            <div className="relative min-h-[160px] overflow-hidden rounded-[12px] border border-[#d5dde4] bg-[#ebeff3] sm:min-h-[200px]">
              <GeneratedImage_a53_home__hero_3 className="absolute inset-0 h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
