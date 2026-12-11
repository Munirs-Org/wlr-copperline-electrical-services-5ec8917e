import Link from "next/link";

const cities = [
  { name: "Raleigh, NC", href: "/service-areas/raleigh-nc" },
  { name: "Cary, NC", href: "/service-areas/cary-nc" },
  { name: "Apex, NC", href: "/service-areas/apex-nc" },
  { name: "Wake Forest, NC", href: "/service-areas/wake-forest-nc" },
];

export default function AboutCommunityList() {
  return (
    <section
      id="triangle-communities"
      aria-labelledby="triangle-communities-heading"
      className="wlr-bg-editorial-rules bg-background py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-6 lg:gap-12">
          <div>
            <p className="font-body text-sm font-semibold text-[#0d79cb]">
              Service Area
            </p>
            <h2
              id="triangle-communities-heading"
              className="mt-2 font-heading text-2xl font-bold leading-tight text-[#0f1b26] md:text-4xl"
            >
              The communities we serve
            </h2>
            <p className="mt-3 font-body text-base font-normal leading-relaxed text-[#0f1b26]/80">
              Residential electrical service across the Triangle.
            </p>
            <Link
              href="/service-areas"
              className="mt-5 inline-flex items-center gap-1.5 font-body text-base font-semibold text-[#0f1b26] underline underline-offset-4 transition-colors hover:text-[#0d79cb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0d79cb] focus-visible:ring-offset-2 rounded-sm"
            >
              View Service Areas
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[#d5dde4]">
            {cities.map((city) => (
              <li
                key={city.name}
                className="flex items-center gap-3 border-b border-r border-[#d5dde4] px-5 py-6"
              >
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#0d79cb]"
                />
                <span className="font-body text-base font-semibold text-[#0f1b26]">
                  {city.name}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
