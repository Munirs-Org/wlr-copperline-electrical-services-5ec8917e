import Link from "next/link";

const rows = [
  {
    title: "Panel upgrades and repairs",
    body: "Replace outdated panels, add capacity for modern loads, and correct unsafe wiring found during inspection.",
  },
  {
    title: "EV chargers and new circuits",
    body: "Install Level 2 EV charging, dedicated appliance circuits, and the wiring new equipment needs.",
  },
  {
    title: "Lighting, fans, and troubleshooting",
    body: "Add fixtures and ceiling fans, track down flickering lights and dead outlets, and fix the cause.",
  },
];

export default function ServiceAreasServiceProcessRows() {
  return (
    <section
      id="home-electrical-work"
      aria-labelledby="home-electrical-work-heading"
      className="wlr-bg-editorial-rules w-full bg-[var(--color-surface-alt)] text-[var(--color-foreground)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-[clamp(40px,3.75vw,80px)] lg:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-12">
          <div className="min-w-0">
            <p className="font-body text-sm font-medium text-[var(--color-primary)]">
              What we do
            </p>
            <h2
              id="home-electrical-work-heading"
              className="mt-2 font-heading text-3xl font-bold tracking-tight md:text-4xl"
            >
              Electrical Service for Your Home
            </h2>
            <p className="mt-4 font-body text-base font-normal leading-relaxed text-[#14161a]">
              Plan an upgrade or tell us what is not working.
            </p>
            <Link
              href="/electrical-services"
              data-track-label="service_process_explore_services"
              className="mt-6 inline-flex items-center gap-2 font-body text-base font-medium text-[var(--color-foreground)] underline underline-offset-4 transition-colors hover:text-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-surface-alt)]"
            >
              Explore Electrical Services
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          <div className="min-w-0">
            <ul className="divide-y divide-[var(--color-border)]">
              {rows.map((row) => (
                <li key={row.title} className="flex gap-4 py-6 first:pt-0 last:pb-0">
                  <span
                    aria-hidden="true"
                    className="mt-2 inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--color-primary)]"
                  />
                  <div className="min-w-0">
                    <h3 className="font-heading text-lg font-bold tracking-tight">
                      {row.title}
                    </h3>
                    <p className="mt-1.5 font-body text-base font-normal leading-relaxed text-[#14161a]">
                      {row.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
