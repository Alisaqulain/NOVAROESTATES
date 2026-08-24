"use client";

import {
  Shield,
  Gem,
  Globe,
  Headphones,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { whyChooseUs } from "@/lib/data";
import { SectionHeading } from "@/components/animations/Counter";

const iconMap: Record<string, LucideIcon> = {
  shield: Shield,
  gem: Gem,
  globe: Globe,
  headphones: Headphones,
  trending: TrendingUp,
};

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-b from-emerald-deep/30 via-transparent to-emerald-deep/30" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="The Novaro Difference"
          title="Why Choose Us"
          description="Experience the difference that dedicated real estate expertise makes."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {whyChooseUs.map((item) => {
            const Icon = iconMap[item.icon] || Shield;
            return (
              <div
                key={item.title}
                className="group glass luxury-shadow rounded-2xl p-6 sm:rounded-3xl sm:p-8"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-gold/20 bg-gold/5">
                  <Icon className="h-6 w-6 text-gold" />
                </div>
                <h3 className="font-serif text-xl text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-soft-gray/60">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
