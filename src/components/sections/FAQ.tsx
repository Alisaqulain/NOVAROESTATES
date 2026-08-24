"use client";

import { faqs } from "@/lib/data";
import { SectionHeading } from "@/components/animations/Counter";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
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

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger>{faq.question}</AccordionTrigger>
              <AccordionContent>{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
