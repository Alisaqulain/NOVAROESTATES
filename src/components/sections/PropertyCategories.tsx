"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { categories } from "@/lib/data";
import { SectionHeading } from "@/components/animations/Counter";

function CategoryCard({
  cat,
  featured = false,
  className = "",
}: {
  cat: (typeof categories)[0];
  featured?: boolean;
  className?: string;
}) {
  return (
    <a
      href="#properties"
      className={`group relative shrink-0 overflow-hidden rounded-2xl sm:rounded-3xl ${className}`}
    >
      <div
        className={`relative overflow-hidden ${
          featured ? "aspect-[16/10] md:aspect-[21/9]" : "aspect-[4/3]"
        }`}
      >
        <Image
          src={cat.image}
          alt={cat.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          sizes="(max-width: 768px) 75vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-bg-dark/40 to-transparent" />

        <div className="absolute inset-0 flex flex-col justify-end p-5 sm:p-6 md:p-8">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="text-[10px] tracking-wider text-gold/80 uppercase sm:text-xs">
                {cat.count} Properties
              </p>
              <h3 className="mt-1 font-serif text-xl text-white transition-colors group-hover:text-gold sm:text-2xl md:text-3xl">
                {cat.title}
              </h3>
              <p className="mt-1.5 max-w-xs text-xs text-soft-gray/60 sm:mt-2 sm:text-sm">
                {cat.description}
              </p>
            </div>
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-gold/10 sm:h-10 sm:w-10">
              <ArrowUpRight className="h-4 w-4 text-gold" />
            </div>
          </div>
        </div>
      </div>
    </a>
  );
}

export default function PropertyCategories() {
  return (
    <section id="categories" className="section-padding relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Browse by Category"
          title="Property Categories"
          description="Explore our diverse portfolio of luxury properties across every category."
        />

        <div className="mobile-scroll-x -mx-4 px-4 md:hidden">
          {categories.map((cat) => (
            <CategoryCard
              key={cat.id}
              cat={cat}
              className="w-[75vw] max-w-[280px]"
            />
          ))}
        </div>

        <div className="hidden gap-4 md:grid md:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat, i) => (
            <CategoryCard
              key={cat.id}
              cat={cat}
              featured={i === 0}
              className={i === 0 ? "md:col-span-2" : ""}
            />
          ))}
        </div>

        <p className="mt-4 text-center text-[10px] tracking-widest text-soft-gray/30 uppercase md:hidden">
          Swipe to explore
        </p>
      </div>
    </section>
  );
}
