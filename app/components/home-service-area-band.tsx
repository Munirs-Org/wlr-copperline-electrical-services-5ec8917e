import Link from "next/link";
import { MapPin } from "lucide-react";

const cities = ["Raleigh, NC", "Cary, NC", "Apex, NC", "Wake Forest, NC"];

export default function HomeServiceAreaBand() {
  return (
    <section
      data-analytics-section="service-areas"
      aria-labelledby="home-service-areas-heading"
      className="w-full bg-[#ebeff3] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="rounded-[14px] border border-[#d5dde4] bg-white p-8 md:p-12">
          <p className="font-body text-sm font-medium text-[#0d79cb]">
            Service Area
          </p>
          <h2
            id="home-service-areas-heading"
            className="mt-2 font-heading text-3xl font-bold text-[#0f1b26]"
          >
            Where We Work
          </h2>
          <p className="mt-3 max-w-[65ch] font-body text-base font-medium text-[#0f1b26]">
            We serve homeowners across the Triangle with licensed residential
            electrical work, from panel upgrades to EV charger installation.
          </p>

          <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4 md:gap-6">
            {cities.map((city) => (
              <li
                key={city}
                className="flex items-center gap-2 rounded-[10px] border border-[#d5dde4] bg-[#f5f7f9] px-4 py-3"
              >
                <MapPin
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[#0d79cb]"
                />
                <span className="font-body text-base font-medium text-[#0f1b26]">
                  {city}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <Link
              href="/service-areas"
              data-track-label="service_areas_view"
              className="font-body text-base font-medium text-[#0f1b26] underline underline-offset-4 transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0d79cb] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
            >
              View Service Areas
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
