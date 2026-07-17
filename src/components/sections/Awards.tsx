"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Award, Trophy } from "lucide-react";
import { awards } from "@/lib/data";
import Counter, { SectionHeading } from "@/components/animations/Counter";

export default function AwardsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="awards" className="section-padding relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Recognition"
          title="Awards & Achievements"
          description="Industry recognition for our commitment to excellence in luxury real estate."
        />

        <div className="mb-16 grid grid-cols-2 gap-6 md:grid-cols-4">
          {[
            { value: 15, label: "Industry Awards" },
            { value: 98, suffix: "%", label: "Client Satisfaction" },
            { value: 50, suffix: "+", label: "Developer Partners" },
            { value: 12, label: "Cities Covered" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <p className="font-serif text-3xl text-gold md:text-4xl">
                <Counter end={stat.value} suffix={stat.suffix || ""} />
              </p>
              <p className="mt-2 text-xs text-soft-gray/50 md:text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <div ref={ref} className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-[1px] bg-gradient-to-b from-gold/40 via-gold/20 to-transparent md:left-1/2" />

          <div className="space-y-8">
            {awards.map((award, i) => (
              <motion.div
                key={award.year + award.title}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.12, duration: 0.6 }}
                className={`relative flex items-center gap-6 pl-16 md:pl-0 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className="absolute left-5 z-10 flex h-6 w-6 items-center justify-center rounded-full border-2 border-gold bg-bg-dark md:left-1/2 md:-translate-x-1/2">
                  <Trophy className="h-3 w-3 text-gold" />
                </div>

                <div className={`flex-1 ${i % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16"}`}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="glass inline-block rounded-2xl p-6 luxury-shadow"
                  >
                    <div className="flex items-center gap-3">
                      <Award className="h-5 w-5 text-gold shrink-0" />
                      <div>
                        <span className="text-xs tracking-wider text-gold">{award.year}</span>
                        <h3 className="font-serif text-lg text-white">{award.title}</h3>
                        <p className="text-xs text-soft-gray/50">{award.org}</p>
                      </div>
                    </div>
                  </motion.div>
                </div>
                <div className="hidden flex-1 md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
