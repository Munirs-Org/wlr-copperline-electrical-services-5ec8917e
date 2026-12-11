import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";

const areas = [
  { name: "Raleigh, NC", href: "/service-areas/raleigh-nc" },
  { name: "Cary, NC", href: "/service-areas/cary-nc" },
  { name: "Apex, NC", href: "/service-areas/apex-nc" },
  { name: "Wake Forest, NC", href: "/service-areas/wake-forest-nc" },
];

export default function ContactServiceAreaBand() {
  return (
    <section
      data-analytics-section="contact-service-area-band"
      className="relative w-full overflow-hidden bg-[#ebeff3] py-[clamp(40px,3.75vw,80px)]"
    >
      {/* Restrained circuit trace in the outer gutter, hidden from AT */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 hidden h-full w-16 text-[#d5dde4] lg:block"
        viewBox="0 0 64 400"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          d="M32 0 V80 L16 96 V200 L48 216 V320 L32 336 V400"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <circle cx="16" cy="96" r="3" fill="currentColor" />
        <circle cx="48" cy="216" r="3" fill="currentColor" />
        <circle cx="32" cy="336" r="3" fill="currentColor" />
      </svg>

      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <h2 className="font-space-grotesk text-[clamp(1.5rem,3vw,2.25rem)] font-bold leading-tight text-[#0f1b26]">
          Where We Provide Service
        </h2>
        <p className="mt-2 max-w-[65ch] font-dm-sans text-base font-normal leading-relaxed text-[#0f1b26]">
          Licensed residential electrical work across the Triangle.
        </p>

        <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {areas.map((area) => (
            <li key={area.name} className="min-w-0">
              <Link
                href={area.href}
                data-track-action="service_area_click"
                data-track-label={`area_${area.name.toLowerCase().replace(/,\s*/g, "-").replace(/\s+/g, "-")}`}
                className="group flex items-center gap-3 rounded-xl border border-[#d5dde4] bg-white px-5 py-4 transition-colors hover:border-[#0d79cb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0d79cb] focus-visible:ring-offset-2 focus-visible:ring-offset-[#ebeff3]"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#ebeff3] text-[#0d79cb]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="min-w-0 font-dm-sans text-base font-medium leading-snug text-[#0f1b26]">
                  {area.name}
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-8">
          <Link
            href="/service-areas"
            data-track-label="contact_view_service_areas"
            className="inline-flex items-center gap-1.5 font-dm-sans text-base font-medium text-[#0f1b26] underline underline-offset-4 transition-colors hover:text-[#0d79cb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0d79cb] focus-visible:ring-offset-2 focus-visible:ring-offset-[#ebeff3]"
          >
            View Service Areas
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
