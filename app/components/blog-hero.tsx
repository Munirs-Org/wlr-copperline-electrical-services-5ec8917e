import { GeneratedImage_a53_blog__hero_1 } from "../../components/generated-assets";

export default function BlogHero() {
  return (
    <section
      data-analytics-section="hero"
      className="wlr-bg-editorial-rules relative w-full bg-[#f5f7f9] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-10 lg:min-h-[calc(100svh-var(--site-header-height))]">
          {/* Copy column */}
          <div className="relative min-w-0">
            {/* Decorative blue circuit trace, outside copy bounds */}
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute -right-6 top-2 hidden h-24 w-40 text-[#0d79cb] lg:block"
              viewBox="0 0 160 96"
              fill="none"
            >
              <path
                d="M0 48 H64 L88 24 H160"
                stroke="currentColor"
                strokeWidth="2"
              />
              <circle cx="64" cy="48" r="4" fill="currentColor" />
              <circle cx="88" cy="24" r="4" fill="currentColor" />
            </svg>
            <p className="font-dm-sans text-sm font-medium text-[#0f1b26]">
              Copperline Electrical Services
            </p>
            <h1 className="font-space-grotesk mt-3 max-w-[16ch] text-pretty text-[clamp(1.625rem,4vw,3.5rem)] font-bold leading-[1.06] tracking-tight text-[#0f1b26]">
              Residential Electrician Blog
            </h1>
            <p className="font-dm-sans mt-4 max-w-[42ch] text-base font-normal leading-relaxed text-[#0f1b26] md:text-lg">
              Know what to ask before upgrading your panel, adding home EV
              charging, or booking electrical work in the Triangle.
            </p>
            <div className="mt-7">
              <button
                type="button"
                data-open-quote="Residential Electrician Blog"
                data-quote-mode="quote"
                data-track-label="hero_request_estimate"
                className="inline-flex items-center justify-center rounded-[8px] bg-[#0d79cb] px-6 py-3 text-[19px] font-bold text-white transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[#0d79cb] focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                Request an Estimate
              </button>
            </div>
          </div>

          {/* Three-frame mosaic: dominant action photo + two stacked frames */}
          <div
            className="grid min-w-0 grid-cols-1 gap-3 lg:h-[min(440px,calc(100svh-var(--site-header-height)-96px))] lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]"
          >
            <div className="relative min-h-[240px] min-w-[120px] overflow-hidden rounded-[14px] border border-[#d5dde4] bg-white lg:h-full">
              <GeneratedImage_a53_blog__hero_1 className="absolute inset-0 h-full w-full object-cover" />
            </div>
            <div className="grid min-w-0 grid-rows-2 gap-3">
              <div className="min-h-[120px] min-w-[120px] rounded-[14px] border border-[#d5dde4] bg-[#ebeff3]" />
              <div className="min-h-[120px] min-w-[120px] rounded-[14px] border border-[#d5dde4] bg-[#ebeff3]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
