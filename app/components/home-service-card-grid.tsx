import Link from "next/link";

const services = [
  {
    index: "01",
    name: "Panel Upgrades",
    description:
      "Replace outdated panels and breaker boxes so your home can safely handle modern electrical loads.",
  },
  {
    index: "02",
    name: "EV Charger Installation",
    description:
      "Level 2 home charging stations installed with dedicated circuits, sized for your vehicle and panel.",
  },
  {
    index: "03",
    name: "Whole-Home Surge Protection",
    description:
      "Whole-panel surge protection that shields appliances, electronics, and HVAC equipment from spikes.",
  },
  {
    index: "04",
    name: "Lighting & Ceiling Fans",
    description:
      "Fixture installs, recessed lighting, dimmers, and ceiling fans wired cleanly and mounted securely.",
  },
  {
    index: "05",
    name: "Troubleshooting & Repairs",
    description:
      "Dead outlets, flickering lights, tripped breakers, and mystery faults diagnosed and fixed properly.",
  },
];

export default function HomeServiceCardGrid() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-surface py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <h2
            id="services-heading"
            className="font-heading text-3xl font-bold text-foreground lg:text-4xl"
          >
            Residential Electrical Services
          </h2>
          <p className="mt-3 font-body text-base leading-relaxed text-foreground/70">
            Plan an upgrade or get help figuring out what is wrong.
          </p>
        </div>

        <div className="wlr-balanced-grid mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Link
              key={service.index}
              href="/electrical-services"
              aria-label={service.name}
              data-track-action="service_click"
              data-track-label={`service_${service.name
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/(^-|-$)/g, "")}`}
              className="group relative flex min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-background p-6 transition-colors duration-200 hover:border-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            >
              <span
                aria-hidden="true"
                className="font-body text-sm font-medium tabular-nums text-primary"
              >
                {service.index}
              </span>
              <h3 className="mt-2 font-heading text-xl font-bold text-foreground underline decoration-transparent decoration-2 underline-offset-4 transition-colors duration-200 group-hover:decoration-primary/50">
                {service.name}
              </h3>
              <p className="mt-2 font-body text-base leading-relaxed text-foreground/70">
                {service.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
