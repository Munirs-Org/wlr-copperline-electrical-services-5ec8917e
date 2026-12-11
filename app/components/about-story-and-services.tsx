import Link from "next/link";

const storyCards = [
  {
    number: "01",
    title: "Residential focus",
    body: "Copperline works on homes only. That focus keeps our crews sharp on the wiring, panels, and fixtures found in Triangle houses.",
  },
  {
    number: "02",
    title: "Panel upgrades",
    body: "We replace undersized or outdated panels so modern appliances, HVAC, and EV chargers run safely on dedicated capacity.",
  },
  {
    number: "03",
    title: "EV charger installs",
    body: "Level 2 charging at home, wired to code with the right breaker protection and a clean, tidy finish.",
  },
  {
    number: "04",
    title: "Surge protection",
    body: "Whole-home surge protection installed at the panel to guard electronics and appliances from voltage spikes.",
  },
  {
    number: "05",
    title: "Lighting and fans",
    body: "From a single ceiling fan to full-room lighting plans, we install fixtures that look right and switch correctly.",
  },
];

export default function AboutStoryAndServices() {
  return (
    <section
      id="about-story"
      aria-labelledby="about-story-heading"
      className="bg-surface py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <h2
            id="about-story-heading"
            className="font-heading text-2xl font-bold leading-tight text-[#0f1b26] md:text-4xl"
          >
            About Copperline Electrical Services Story
          </h2>
          <p className="mt-4 font-body text-base font-normal leading-relaxed text-[#0f1b26]">
            Copperline focuses on residential electrical work, from installing a
            ceiling fan to upgrading the panel that powers your home.
          </p>
        </div>

        <ol className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {storyCards.map((card) => (
            <li key={card.number} className="min-w-0">
              <article className="h-full overflow-hidden rounded-xl border border-[#d5dde4] bg-white p-6">
                <p className="font-body text-sm font-semibold tabular-nums text-[#0d79cb]">
                  {card.number}
                </p>
                <h3 className="mt-2 line-clamp-2 text-balance font-heading text-lg font-bold leading-snug text-[#0f1b26]">
                  {card.title}
                </h3>
                <p className="mt-2 font-body text-base font-normal leading-relaxed text-[#0f1b26]">
                  {card.body}
                </p>
              </article>
            </li>
          ))}
        </ol>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            href="/electrical-services"
            data-track-action="service_click"
            data-track-label="service_electrical-services"
            className="inline-flex items-center whitespace-nowrap rounded-lg bg-[#0d79cb] px-6 py-3 font-body text-[19px] font-bold text-white transition-colors hover:bg-[#0b6ab3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0d79cb] focus-visible:ring-offset-2"
          >
            Explore Electrical Services
          </Link>
          <Link
            href="/service-areas"
            className="font-body text-base font-semibold text-[#0f1b26] underline underline-offset-4 hover:text-[#0d79cb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0d79cb] focus-visible:ring-offset-2"
          >
            See the full service overview
          </Link>
        </div>
      </div>
    </section>
  );
}
