import Link from "next/link";
import { Zap } from "lucide-react";
import {
  GeneratedImage_a53_electrical_services__hero_1,
  GeneratedImage_a53_electrical_services__hero_2,
  GeneratedImage_a53_electrical_services__hero_3,
} from "../../components/generated-assets";

export default function ElectricalServicesHero() {
  return (
    <section
      data-analytics-section="hero"
      className="wlr-bg-editorial-rules w-full bg-[var(--color-background)] text-[var(--color-foreground)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-[clamp(40px,3.75vw,80px)] md:px-12">
        {/* Centered compact copy */}
        <div className="relative mx-auto max-w-3xl text-center">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-16 top-2 hidden h-24 w-24 text-[var(--color-primary)] lg:block"
          >
            <svg viewBox="0 0 96 96" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="8" cy="8" r="4" />
              <path d="M8 12v28h40v28h32" />
              <circle cx="84" cy="68" r="4" />
            </svg>
          </span>
          <p className="font-body text-sm font-medium text-[var(--color-primary)]">
            Raleigh, NC and nearby communities
          </p>
          <h1 className="mx-auto mt-3 max-w-[18ch] text-balance font-heading text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[1.06]">
            Residential Electrical Services in Raleigh
          </h1>
          <p className="mx-auto mt-4 max-w-[52ch] font-body text-base font-normal leading-relaxed text-[var(--color-foreground)]/80">
            Licensed electricians for panel upgrades, EV charger installation, lighting, and
            electrical troubleshooting at home.
          </p>
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              data-open-quote="Residential Electrical Services"
              data-quote-mode="quote"
              data-track-label="hero_request_estimate"
              className="inline-flex items-center gap-2 rounded-[8px] bg-[var(--color-primary)] px-7 py-3 text-[19px] font-bold text-[var(--primary-foreground)] transition-transform duration-200 hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:outline-none motion-reduce:transition-none"
            >
              <Zap aria-hidden="true" className="h-5 w-5" />
              Request an Estimate
            </button>
          </div>
        </div>

        {/* Full-container asymmetric mosaic */}
        <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[2fr_1fr] lg:grid-rows-2">
          {/* Dominant EV installation frame spans both rows on desktop */}
          <div className="relative min-h-[220px] overflow-hidden rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface-alt)] sm:col-span-2 lg:col-span-1 lg:row-span-2 lg:min-h-[320px]">
            <GeneratedImage_a53_electrical_services__hero_1 className="absolute inset-0 h-full w-full object-cover" />
          </div>
          {/* Wide panel context shot */}
          <div className="relative min-h-[150px] overflow-hidden rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface-alt)] lg:min-h-[150px]">
            <GeneratedImage_a53_electrical_services__hero_2 className="absolute inset-0 h-full w-full object-cover" />
          </div>
          {/* Equipment detail */}
          <div className="relative min-h-[150px] overflow-hidden rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface-alt)] lg:min-h-[150px]">
            <GeneratedImage_a53_electrical_services__hero_3 className="absolute inset-0 h-full w-full object-cover" />
          </div>
        </div>

        <p className="mt-4 text-center font-body text-sm text-[var(--color-foreground)]/70">
          Serving{" "}
          <Link data-track-action="service_area_click" data-track-label="area_wake_forest_nc"
            href="/service-areas/wake-forest-nc"
            className="font-medium text-[var(--color-foreground)] underline underline-offset-4 hover:text-[var(--color-primary)] focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            Raleigh, Cary, Apex, and Wake Forest
          </Link>
        </p>
      </div>
    </section>
  );
}
