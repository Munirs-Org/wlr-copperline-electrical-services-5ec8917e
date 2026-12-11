import Link from "next/link";
import {
  Zap,
  BatteryCharging,
  ShieldCheck,
  Lightbulb,
  Search,
} from "lucide-react";

type Service = {
  name: string;
  description: string;
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
};

const services: Service[] = [
  {
    name: "Panel Upgrades",
    description:
      "Replace outdated or overloaded panels with modern capacity for today's household demands.",
    icon: Zap,
  },
  {
    name: "EV Charger Installation",
    description:
      "Level 2 home charging circuits installed safely, with the right breaker and wiring for your vehicle.",
    icon: BatteryCharging,
  },
  {
    name: "Whole-Home Surge Protection",
    description:
      "Panel-mounted surge devices that help shield appliances, electronics, and HVAC equipment.",
    icon: ShieldCheck,
  },
  {
    name: "Lighting & Ceiling Fans",
    description:
      "Fixture swaps, recessed lighting, dimmers, and ceiling fan installs finished cleanly.",
    icon: Lightbulb,
  },
  {
    name: "Electrical Troubleshooting",
    description:
      "Diagnosis for dead circuits, flickering lights, tripping breakers, and unexplained outages.",
    icon: Search,
  },
];

export default function ElectricalServicesServiceCatalog() {
  return (
    <section
      id="electrical-services-overview"
      aria-labelledby="electrical-services-overview-heading"
      className="bg-surface py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="font-body text-sm font-medium text-[#0d79cb]">
            Residential Electrical Services Raleigh NC Overview
          </p>
          <h2
            id="electrical-services-overview-heading"
            className="mt-2 font-heading text-3xl font-bold leading-tight text-[#0f1b26] md:text-4xl"
          >
            Home Electrical Services in Raleigh, NC
          </h2>
          <p className="mt-3 font-body text-base font-normal leading-relaxed text-[#0f1b26]">
            Choose a service to start an estimate request.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.name}
                className="relative min-w-0 overflow-hidden rounded-xl border border-[#d5dde4] bg-white p-6 transition-colors duration-200 hover:border-[#0d79cb] focus-within:border-[#0d79cb]"
              >
                <Icon className="h-7 w-7 text-[#0d79cb]" aria-hidden={true} />
                <h3 className="mt-4 font-heading text-xl font-bold leading-snug text-[#0f1b26]">
                  {service.name}
                </h3>
                <p className="mt-2 font-body text-base font-normal leading-relaxed text-[#0f1b26]">
                  {service.description}
                </p>
                <div className="mt-5">
                  <button
                    type="button"
                    data-open-quote={service.name}
                    data-quote-mode="quote"
                    data-track-action="service_click"
                    data-track-label={`service_${service.name
                      .toLowerCase()
                      .replace(/[^a-z0-9]+/g, "-")
                      .replace(/(^-|-$)/g, "")}`}
                    aria-label={`Request an estimate for ${service.name}`}
                    className="inline-flex min-w-[110px] items-center justify-center whitespace-nowrap rounded-md bg-[#0d79cb] px-5 py-2.5 font-body text-[19px] font-bold text-white transition-opacity duration-200 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0d79cb] focus-visible:ring-offset-2 motion-reduce:transition-none"
                  >
                    Request an Estimate
                  </button>
                </div>
                <Link
                  href="/contact"
                  className="absolute inset-0 z-0"
                  aria-label={`Contact Copperline Electrical Services about ${service.name}`}
                  tabIndex={-1}
                >
                  <span className="sr-only">Contact us</span>
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
