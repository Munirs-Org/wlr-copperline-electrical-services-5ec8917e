import { Check } from "lucide-react";

const keyPoints = [
  "Describe the upgrade or electrical problem.",
  "Include the city where the work is needed.",
];

export default function AboutLicensedWorkBand() {
  return (
    <section
      id="licensed-residential-work"
      aria-labelledby="licensed-residential-work-heading"
      className="w-full bg-[#ebeff3] text-[#0f1b26]"
    >
      <div className="mx-auto max-w-7xl px-6 py-[clamp(40px,3.75vw,80px)] md:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-start lg:gap-12">
          <div>
            <p className="font-body text-sm font-semibold uppercase tracking-wide text-[#0d79cb]">
              What we do
            </p>
            <h2
              id="licensed-residential-work-heading"
              className="mt-3 font-heading text-3xl font-bold leading-tight md:text-5xl"
            >
              Licensed residential electrician
            </h2>
            <p className="mt-4 max-w-[60ch] font-body text-base font-normal leading-relaxed text-[#0f1b26]/80">
              For an estimate, tell us what you want to install, upgrade, or
              repair.
            </p>
          </div>

          <ul className="divide-y divide-[#d5dde4] border-y border-[#d5dde4]">
            {keyPoints.map((point) => (
              <li key={point} className="flex items-start gap-3 py-4">
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0d79cb]/10 text-[#0d79cb]"
                >
                  <Check className="h-4 w-4" strokeWidth={2} />
                </span>
                <span className="font-body text-base font-normal leading-relaxed text-[#0f1b26]">
                  {point}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
