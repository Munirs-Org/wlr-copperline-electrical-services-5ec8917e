export default function HomeCredibilityBand() {
  const facts = [
    "Electrical upgrades, installations, and troubleshooting",
    "Serving homes in Raleigh, Cary, Apex, and Wake Forest",
  ];

  return (
    <section
      data-analytics-section="home-credibility-band"
      className="w-full bg-[#ebeff3] text-[#0f1b26]"
    >
      <div className="mx-auto max-w-7xl px-6 py-[clamp(40px,3.75vw,80px)] md:px-12">
        <h2 className="font-heading text-3xl font-bold tracking-tight">
          Licensed for Residential Electrical Work
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-8">
          {facts.map((fact, i) => (
            <div
              key={fact}
              className={
                i === 0
                  ? "flex items-start gap-3 md:border-r md:border-[#d5dde4] md:pr-8"
                  : "flex items-start gap-3"
              }
            >
              <span
                aria-hidden="true"
                className="mt-2 inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-[#0d79cb]"
              />
              <p className="font-body text-base font-medium leading-relaxed">
                {fact}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
