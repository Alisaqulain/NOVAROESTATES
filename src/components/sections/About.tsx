"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { timeline, stats } from "@/lib/data";
import Counter, { SectionHeading } from "@/components/animations/Counter";

export default function About() {
  const ref = useRef(null);
  const timelineRef = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const timelineInView = useInView(timelineRef, { once: true, margin: "-80px" });

  return (
    <section id="about" className="relative py-24 md:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
              <Image
                src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80"
                alt="Luxury interior"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/60 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-6 glass-strong luxury-shadow rounded-2xl p-6 md:p-8">
              <p className="font-serif text-4xl text-gold">
                <Counter end={20} suffix="+" />
              </p>
              <p className="mt-1 text-sm text-soft-gray/60">Years of Excellence</p>
            </div>
          </motion.div>

          <div>
            <SectionHeading
              subtitle="Our Story"
              title="Crafting Extraordinary Living Experiences"
              description="Since 2004, Novaro Estates has been the trusted name in luxury real estate, connecting discerning clients with properties that transcend ordinary living."
              align="left"
            />

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="glass rounded-2xl p-6 md:p-8"
            >
              <p className="text-sm tracking-wider text-gold uppercase mb-3">
                Message from CEO
              </p>
              <p className="font-serif text-lg italic leading-relaxed text-soft-gray/80">
                &ldquo;We don&apos;t just sell properties—we curate lifestyles. Every home
                in our portfolio represents our unwavering commitment to excellence,
                integrity, and the art of luxury living.&rdquo;
              </p>
              <div className="mt-4 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full overflow-hidden relative">
                  <Image
                    src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80"
                    alt="CEO"
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">Arjun Novaro</p>
                  <p className="text-xs text-soft-gray/50">Founder & CEO</p>
                </div>
              </div>
            </motion.div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="rounded-2xl border border-gold/10 p-5"
                >
                  <p className="font-serif text-2xl text-gold">
                    <Counter end={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-1 text-xs text-soft-gray/50">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div ref={timelineRef} className="mt-32">
          <SectionHeading
            subtitle="Our Journey"
            title="Two Decades of Excellence"
          />

          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 hidden w-[1px] -translate-x-1/2 bg-gradient-to-b from-gold/40 via-gold/20 to-transparent md:block" />

            <div className="space-y-12">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 30 }}
                  animate={timelineInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: i * 0.15, duration: 0.6 }}
                  className={`flex flex-col gap-4 md:flex-row md:items-center ${
                    i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div className={`flex-1 ${i % 2 === 0 ? "md:text-right md:pr-12" : "md:text-left md:pl-12"}`}>
                    <span className="text-sm tracking-wider text-gold">{item.year}</span>
                    <h3 className="mt-1 font-serif text-xl text-white">{item.title}</h3>
                    <p className="mt-2 text-sm text-soft-gray/60">{item.description}</p>
                  </div>
                  <div className="relative z-10 mx-auto hidden h-4 w-4 rounded-full border-2 border-gold bg-bg-dark md:block" />
                  <div className="flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
