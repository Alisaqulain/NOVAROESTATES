"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { categories } from "@/lib/data";
import { SectionHeading } from "@/components/animations/Counter";

export default function PropertyCategories() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="categories" className="relative py-24 md:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          subtitle="Browse by Category"
          title="Property Categories"
          description="Explore our diverse portfolio of luxury properties across every category."
        />

        <div ref={ref} className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat, i) => (
            <motion.a
              key={cat.id}
              href="#properties"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{
                duration: 0.6,
                delay: i * 0.08,
                ease: [0.76, 0, 0.24, 1],
              }}
              className={`group relative overflow-hidden rounded-3xl ${
                i === 0 ? "md:col-span-2 md:row-span-1" : ""
              }`}
              data-cursor="pointer"
            >
              <div
                className={`relative overflow-hidden ${
                  i === 0 ? "aspect-[21/9]" : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={cat.image}
                  alt={cat.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-bg-dark/40 to-transparent" />

                <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8">
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-xs tracking-wider text-gold/80 uppercase">
                        {cat.count} Properties
                      </p>
                      <h3 className="mt-1 font-serif text-2xl text-white md:text-3xl transition-colors group-hover:text-gold">
                        {cat.title}
                      </h3>
                      <p className="mt-2 max-w-xs text-sm text-soft-gray/60 opacity-0 transition-all duration-300 group-hover:opacity-100">
                        {cat.description}
                      </p>
                    </div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:bg-gold/10">
                      <ArrowUpRight className="h-4 w-4 text-gold" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
