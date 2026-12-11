import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Which areas does Copperline Electrical Services cover?",
    a: "We serve homes in Raleigh, Cary, Apex, and Wake Forest, NC. If you are nearby in the Triangle, request an estimate and we will confirm coverage for your address.",
  },
  {
    q: "Do you handle both small repairs and larger projects?",
    a: "Yes. From a single outlet or ceiling fan install to panel upgrades and EV charger installation, we scope each job clearly before any work begins.",
  },
  {
    q: "How do I request an estimate for my home?",
    a: "Tell us what you need through our contact form. We will review the details, answer questions, and provide a clear estimate for the work.",
  },
];

export default function WlrTemplatesServiceAreasLocalFaq() {
  return (
    <section
      id="area-questions"
      aria-labelledby="area-questions-heading"
      className="wlr-bg-editorial-rules w-full bg-[var(--color-surface-alt)] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-12">
          <div className="min-w-0">
            <p className="font-body text-sm font-semibold text-[var(--color-primary)]">
              Coverage
            </p>
            <h2
              id="area-questions-heading"
              className="mt-2 font-heading text-3xl font-bold leading-tight text-[var(--color-foreground)]"
            >
              Service Area Questions
            </h2>
            <p className="mt-3 max-w-[45ch] font-body text-base font-normal leading-relaxed text-[var(--color-foreground)]">
              Copperline serves homes in Raleigh, Cary, Apex, and Wake Forest, NC.
            </p>
            <Link
              href="/service-areas"
              data-track-label="faq_view_all_service_areas"
              className="mt-5 inline-block font-body text-base font-semibold text-[var(--color-foreground)] underline underline-offset-4 hover:text-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2"
            >
              View All Service Areas
            </Link>
          </div>

          <div className="min-w-0">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((item, i) => (
                <AccordionItem
                  key={item.q}
                  value={`faq-${i}`}
                  className="border-[var(--color-border)]"
                >
                  <AccordionTrigger className="min-w-0 text-left font-heading text-lg font-semibold text-[var(--color-foreground)] hover:no-underline focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="font-body text-base font-normal leading-relaxed text-[var(--color-foreground)]">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
