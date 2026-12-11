import {
  GeneratedImage_a53_about__hero_1,
  GeneratedImage_a53_about__hero_2,
  GeneratedImage_a53_about__hero_3,
} from "../../components/generated-assets";

export default function AboutHero() {
  return (
    <section
      data-analytics-section="hero"
      aria-labelledby="about-hero-heading"
      className="wlr-bg-editorial-rules bg-background py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-10">
          {/* Copy column */}
          <div className="min-w-0">
            <p className="font-body text-sm font-semibold text-primary">
              Licensed Residential Electrician
            </p>
            <h1
              id="about-hero-heading"
              className="font-heading mt-3 text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[1.04] tracking-tight text-balance text-foreground"
            >
              About Copperline Electrical Services
            </h1>
            <p className="font-body mt-4 max-w-[38ch] text-base font-normal leading-relaxed text-foreground/80 md:text-lg">
              Licensed residential electrical work for homeowners in Raleigh,
              Cary, Apex, and Wake Forest, NC.
            </p>
            <div className="mt-6">
              <button
                type="button"
                data-open-quote="Residential Electrical Estimate"
                data-quote-mode="quote"
                data-track-label="hero_request_estimate"
                className="inline-flex min-h-[44px] items-center justify-center rounded-[8px] bg-primary px-6 text-[19px] font-bold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                Request an Estimate
              </button>
            </div>

            {/* Fine blue circuit trace in the open space beneath the copy */}
            <svg
              aria-hidden="true"
              viewBox="0 0 320 64"
              fill="none"
              className="mt-8 hidden h-16 w-full max-w-[320px] text-primary lg:block"
            >
              <path
                d="M4 32 H120 V12 H200 M120 32 V52 H260"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <circle cx="200" cy="12" r="3" fill="currentColor" />
              <circle cx="260" cy="52" r="3" fill="currentColor" />
              <circle cx="4" cy="32" r="3" fill="currentColor" />
            </svg>
          </div>

          {/* Asymmetric mosaic */}
          <div className="grid min-w-0 grid-cols-2 grid-rows-2 gap-1.5 md:gap-2 lg:h-[400px]">
            {/* Room-wide context frame spanning two rows at left */}
            <div className="relative col-span-1 row-span-2 min-h-[220px] overflow-hidden rounded-[14px] border border-border bg-surface-alt">
              <GeneratedImage_a53_about__hero_1 className="absolute inset-0 h-full w-full object-cover" />
            </div>
            {/* Dominant EV installation frame at upper right */}
            <div className="relative col-span-1 row-span-1 min-h-[160px] overflow-hidden rounded-[14px] border border-border bg-surface-alt">
              <GeneratedImage_a53_about__hero_2 className="absolute inset-0 h-full w-full object-cover" />
            </div>
            {/* Tight equipment crop below it */}
            <div className="relative col-span-1 row-span-1 min-h-[160px] overflow-hidden rounded-[14px] border border-border bg-surface-alt">
              <GeneratedImage_a53_about__hero_3 className="absolute inset-0 h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
