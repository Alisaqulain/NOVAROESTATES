import { faqs } from "@/lib/data";
import { SectionHeading } from "@/components/SectionHeading";
import { BRAND } from "@/lib/brand";

export default function FAQ() {
  return (
    <section id="faq" className="section-padding relative">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Questions"
          title="Frequently Asked Questions"
          description={`Everything you need to know about ${BRAND.name} and booking your home.`}
        />

        <div className="w-full">
          {faqs.map((faq, i) => (
            <details key={i} className="group border-b border-gold/10">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left font-serif text-base text-white transition-colors hover:text-gold sm:py-6 sm:text-lg">
                {faq.question}
                <svg
                  className="h-5 w-5 shrink-0 text-gold transition-transform duration-200 group-open:rotate-180"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </summary>
              <p className="pb-6 pt-0 text-sm leading-relaxed text-soft-gray/80">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
