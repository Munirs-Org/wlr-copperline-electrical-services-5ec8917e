import Link from "next/link";
import { MapPin } from "lucide-react";

const serviceAreas = [
  { name: "Raleigh, NC", href: "/service-areas/raleigh-nc" },
  { name: "Cary, NC", href: "/service-areas/cary-nc" },
  { name: "Apex, NC", href: "/service-areas/apex-nc" },
  { name: "Wake Forest, NC", href: "/service-areas/wake-forest-nc" },
];

export default function ElectricalServicesServiceAreaBand() {
  return (
    <section
      data-analytics-section="licensed-local-service"
      className="w-full bg-[#ebeff3] py-[clamp(40px,3.75vw,80px)] text-[#0f1b26]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[2fr_3fr]">
          <div>
            <p className="font-body text-sm font-medium text-[#0d79cb]">
              Service Area
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold md:text-3xl">
              Licensed Residential Electrical Work
            </h2>
          </div>
          <div>
            <p className="font-body text-base font-normal leading-relaxed text-[#0f1b26]">
              Copperline serves homeowners in Raleigh, Cary, Apex, and Wake
              Forest, NC.
            </p>
            <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {serviceAreas.map((area) => (
                <li key={area.name}>
                  <Link
                    href={area.href}
                    data-track-action="service_area_click"
                    data-track-label={`area_${area.name
                      .toLowerCase()
                      .replace(/,?\s+/g, "-")}`}
                    className="inline-flex items-center gap-2 font-body text-base font-medium text-[#0f1b26] underline decoration-[#d5dde4] underline-offset-4 transition-colors hover:decoration-[#0d79cb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0d79cb] focus-visible:ring-offset-2 focus-visible:ring-offset-[#ebeff3]"
                  >
                    <MapPin
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-[#0d79cb]"
                    />
                    {area.name}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <Link
                href="/service-areas"
                data-track-label="service_area_band_view_service_areas"
                className="inline-flex items-center gap-2 font-body text-base font-medium text-[#0f1b26] underline underline-offset-4 transition-colors hover:text-[#0d79cb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0d79cb] focus-visible:ring-offset-2 focus-visible:ring-offset-[#ebeff3]"
              >
                View Service Areas
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
