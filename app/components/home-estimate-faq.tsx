import Link from "next/link";

const faqs = [
  {
    question: "What work needs a permit in the Triangle?",
    answer:
      "Most panel upgrades, new circuits, EV charger installs, and service changes require an electrical permit. We handle the permit and inspection scheduling for you, so your project stays code-compliant from day one.",
  },
  {
    question: "How is an estimate prepared?",
    answer:
      "Tell us what your home needs and we will walk the scope with you, either on site or by phone for straightforward jobs. You receive a clear written estimate covering materials, labor, and timeline before any work begins.",
  },
  {
    question: "Which areas do you serve?",
    answer:
      "We work with homeowners across Raleigh, Cary, Apex, and Wake Forest. If you are nearby in Wake County, reach out and we will confirm availability for your neighborhood.",
  },
];

export default function HomeEstimateFaq() {
  return (
    <section
      id="estimate-faq"
      data-analytics-section="estimate-faq"
      className="w-full bg-surface py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="font-body text-sm font-medium text-[#0d79cb]">
            Estimate questions
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold text-[#0f1b26]">
            Before You Request an Estimate
          </h2>
          <p className="mt-3 font-body text-base leading-relaxed text-[#0f1b26]/80">
            A few quick answers so you know exactly what to expect when you
            reach out.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {faqs.map((faq) => (
            <article
              key={faq.question}
              className="rounded-xl border border-[#d5dde4] bg-white p-6"
            >
              <div className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2 inline-block h-2 w-2 shrink-0 rounded-full bg-[#0d79cb]"
                />
                <h3 className="font-heading text-lg font-bold leading-snug text-[#0f1b26]">
                  {faq.question}
                </h3>
              </div>
              <p className="mt-3 font-body text-base leading-relaxed text-[#0f1b26]/80">
                {faq.answer}
              </p>
            </article>
          ))}
        </div>

        <p className="mt-8 font-body text-base text-[#0f1b26]/80">
          Have a different question?{" "}
          <Link
            href="/contact"
            data-track-label="faq_contact_link"
            className="font-medium text-[#0f1b26] underline decoration-[#0d79cb] underline-offset-4 hover:text-[#0d79cb]"
          >
            Contact our team
          </Link>{" "}
          and we will point you in the right direction.
        </p>
      </div>
    </section>
  );
}
