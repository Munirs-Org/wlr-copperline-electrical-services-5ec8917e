import { MapPin, ClipboardList, Plug, CalendarDays } from "lucide-react";

const items = [
  {
    icon: MapPin,
    title: "Your city or ZIP code",
    body: "Helps us confirm coverage and route the nearest electrician.",
  },
  {
    icon: ClipboardList,
    title: "The issue you noticed or the upgrade you want",
    body: "A short description is enough. Flickering lights, a tripping breaker, or a planned upgrade all work.",
  },
  {
    icon: Plug,
    title: "Charger or appliance model, if known",
    body: "Model details let us plan the right circuit and amperage before we arrive.",
  },
  {
    icon: CalendarDays,
    title: "Days or times that work for a visit",
    body: "We will schedule the estimate around the windows you give us.",
  },
];

export default function ElectricalServicesRequestChecklist() {
  return (
    <section
      id="estimate-request-checklist"
      aria-labelledby="estimate-request-checklist-heading"
      className="wlr-bg-editorial-rules w-full bg-background py-[clamp(40px,3.75vw,80px)] text-foreground"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_2fr] lg:gap-8">
          <div className="min-w-0">
            <p className="font-body text-sm font-medium text-primary">
              Estimate requests
            </p>
            <h2
              id="estimate-request-checklist-heading"
              className="mt-2 font-heading text-3xl font-bold leading-tight text-foreground"
            >
              What to Include in Your Request
            </h2>
            <p className="mt-4 max-w-sm font-body text-base font-normal leading-relaxed text-foreground/80">
              Share what you know. You do not need to open your electrical
              panel.
            </p>
          </div>

          <ol className="relative min-w-0">
            <span
              aria-hidden="true"
              className="absolute left-[19px] top-4 bottom-4 hidden w-px bg-border sm:block"
            />
            {items.map((item, index) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.title}
                  className={
                    index === items.length - 1
                      ? "relative"
                      : "relative border-b border-border pb-6"
                  }
                >
                  <div className="flex items-start gap-4 sm:gap-6">
                    <span
                      aria-hidden="true"
                      className="relative z-10 mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-surface text-primary"
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.5} />
                    </span>
                    <div className="min-w-0 pt-1">
                      <h3 className="font-heading text-lg font-bold leading-snug text-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-1 font-body text-base font-normal leading-relaxed text-foreground/80">
                        {item.body}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
