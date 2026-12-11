import Link from "next/link";
import { Zap, PanelTop, PlugZap, Lightbulb, SearchCheck, type LucideIcon} from "lucide-react";

type ServiceCard = {
  index: string;
  title: string;
  body: string;
  icon: LucideIcon;
};

const services: ServiceCard[] = [
  {
    index: "01",
    title: "Electrical Panel Upgrades",
    body: "Replace outdated or overloaded panels so your home can safely handle modern electrical demand.",
    icon: PanelTop,
  },
  {
    index: "02",
    title: "EV Charger Installation",
    body: "Level 2 home charging stations installed cleanly, with the circuit capacity to support them.",
    icon: PlugZap,
  },
  {
    index: "03",
    title: "Whole-Home Surge Protection",
    body: "Panel-level surge protection that shields appliances, electronics, and wiring from voltage spikes.",
    icon: Zap,
  },
  {
    index: "04",
    title: "Lighting & Ceiling Fans",
    body: "Fixture installs, recessed lighting, and ceiling fans wired correctly the first time.",
    icon: Lightbulb,
  },
  {
    index: "05",
    title: "Troubleshooting & Repairs",
    body: "Flickering lights, dead outlets, and tripping circuits diagnosed and fixed at the source.",
    icon: SearchCheck,
  },
];

export default function WlrTemplatesServiceAreasServiceOverview() {
  return (
    <section
      id="area-services"
      aria-labelledby="area-services-heading"
      className="bg-[#f5f7f9] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <h2
            id="area-services-heading"
            className="font-heading text-3xl font-bold leading-tight text-[#0f1b26]"
          >
            Electrical Services in {"{city}"}
          </h2>
          <p className="mt-3 font-body text-base font-normal leading-relaxed text-[#0f1b26]/80">
            From planned upgrades to problems that need a closer look, here&rsquo;s
            what Copperline can help with.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.index}
                className="min-w-0 overflow-hidden rounded-xl border border-[#d5dde4] bg-white p-6"
              >
                <span
                  aria-hidden="true"
                  className="font-body text-sm font-semibold tabular-nums text-[#0d79cb]"
                >
                  {service.index}
                </span>
                <div className="mt-3 flex h-10 w-10 items-center justify-center rounded-lg bg-[#0d79cb]/10 text-[#0d79cb]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 line-clamp-2 text-balance font-heading text-lg font-bold leading-snug text-[#0f1b26]">
                  {service.title}
                </h3>
                <p className="mt-2 font-body text-base font-normal leading-relaxed text-[#0f1b26]/75">
                  {service.body}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-8">
          <Link
            href="/electrical-services"
            data-track-label="service_overview_explore_services"
            className="inline-flex items-center gap-1.5 font-body text-base font-semibold text-[#0f1b26] underline underline-offset-4 transition-opacity hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0d79cb] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f5f7f9]"
          >
            Explore Electrical Services
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
