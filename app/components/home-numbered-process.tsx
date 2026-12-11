import { Zap } from "lucide-react";

const steps = [
  {
    title: "Tell us what you need",
    description:
      "Send a short description of the electrical work, whether it is a panel upgrade, EV charger, or a fixture that has stopped working.",
  },
  {
    title: "Get a clear estimate",
    description:
      "We review the details, answer questions, and provide a straightforward written estimate before any work is scheduled.",
  },
  {
    title: "Schedule the visit",
    description:
      "Pick a time that works for your household. We arrive prepared with the right materials and keep the work area tidy.",
  },
  {
    title: "Walk through the finished work",
    description:
      "We test every circuit, explain what was done, and leave you with documentation for your records.",
  },
];

export default function HomeNumberedProcess() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="bg-background py-[clamp(40px,3.75vw,80px)] text-foreground"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <h2
          id="process-heading"
          className="font-heading font-bold text-3xl text-balance"
        >
          How to Get Started
        </h2>
        <p className="mt-3 max-w-[65ch] font-body text-base leading-relaxed text-foreground/80">
          Four simple steps from your first message to finished electrical work
          in your home.
        </p>

        <ol className="relative mt-10 grid grid-cols-[2rem_minmax(0,1fr)] gap-x-6 gap-y-4 md:grid-cols-[3rem_minmax(0,1fr)_minmax(0,2fr)] md:gap-y-6">
          {/* Decorative circuit spine (desktop only) */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-[1.5rem] top-2 bottom-2 hidden w-px bg-gradient-to-b from-primary/60 via-primary/30 to-transparent md:block"
          />

          {steps.map((step, index) => (
            <li
              key={step.title}
              className="col-span-2 grid grid-cols-subgrid md:col-span-3"
            >
              <div className="relative flex items-start justify-start">
                <span className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full border border-primary/40 bg-background font-body text-sm font-medium tabular-nums text-primary">
                  {index + 1}
                </span>
              </div>
              <div className="pt-1">
                <h3 className="font-heading text-lg font-bold text-foreground">
                  {step.title}
                </h3>
              </div>
              <div className="col-span-2 pt-1 md:col-span-1 md:pt-1">
                <p className="max-w-[65ch] font-body text-base leading-relaxed text-foreground/80">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex items-center gap-2 text-sm font-medium text-primary">
          <Zap aria-hidden="true" className="h-4 w-4" />
          <span>Serving Raleigh, Cary, Apex, and Wake Forest</span>
        </div>
      </div>
    </section>
  );
}
