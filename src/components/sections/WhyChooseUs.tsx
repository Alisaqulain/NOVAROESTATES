"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Shield,
  Gem,
  Globe,
  Headphones,
  TrendingUp,
  Key,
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
  key: Key,
};

export default function WhyChooseUs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="why-us" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-b from-emerald-deep/30 via-transparent to-emerald-deep/30" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="The Novaro Difference"
          title="Why Choose Us"
          description="Experience the difference that two decades of luxury real estate expertise makes."
        />

        <div ref={ref} className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {whyChooseUs.map((item, i) => {
            const Icon = iconMap[item.icon] || Shield;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.6,
                  delay: i * 0.1,
                  ease: [0.76, 0, 0.24, 1],
                }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="group glass luxury-shadow hover:luxury-shadow-hover rounded-2xl p-6 transition-all duration-500 sm:rounded-3xl sm:p-8"
              >
                <motion.div
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                  className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-gold/20 bg-gold/5"
                >
                  <Icon className="h-6 w-6 text-gold" />
                </motion.div>
                <h3 className="font-serif text-xl text-white transition-colors group-hover:text-gold">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-soft-gray/60">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
