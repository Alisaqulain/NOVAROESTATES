"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { Heart, MapPin, BedDouble, Bath, Maximize, ArrowUpRight } from "lucide-react";
import { properties } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import { SectionHeading } from "@/components/animations/Counter";
import { Button } from "@/components/ui/button";

export default function FeaturedProperties() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [wishlist, setWishlist] = useState<number[]>([]);

  const toggleWishlist = (id: number) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  return (
    <section id="properties" className="relative py-24 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-deep/20 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          subtitle="Exclusive Collection"
          title="Featured Luxury Properties"
          description="Handpicked residences that define the pinnacle of luxury living."
        />

        <div ref={ref} className="grid gap-8 md:grid-cols-2">
          {properties.map((property, i) => (
            <motion.article
              key={property.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.7,
                delay: i * 0.15,
                ease: [0.76, 0, 0.24, 1],
              }}
              className="group luxury-shadow hover:luxury-shadow-hover relative overflow-hidden rounded-3xl bg-bg-card transition-all duration-500"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={property.image}
                  alt={property.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-transparent to-transparent opacity-80" />

                <div className="absolute top-4 left-4">
                  <span className="glass rounded-full px-4 py-1.5 text-xs tracking-wider text-gold uppercase">
                    {property.type}
                  </span>
                </div>

                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => toggleWishlist(property.id)}
                  className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full glass transition-colors hover:bg-gold/20"
                  data-cursor="pointer"
                  aria-label="Add to wishlist"
                >
                  <Heart
                    className={`h-4 w-4 transition-colors ${
                      wishlist.includes(property.id)
                        ? "fill-gold text-gold"
                        : "text-white"
                    }`}
                  />
                </motion.button>

                <div className="absolute bottom-4 left-4 right-4">
                  <p className="font-serif text-3xl text-gold">
                    {formatPrice(property.price)}
                  </p>
                </div>
              </div>

              <div className="p-6 md:p-8">
                <h3 className="font-serif text-2xl text-white transition-colors group-hover:text-gold">
                  {property.title}
                </h3>
                <p className="mt-2 flex items-center gap-2 text-sm text-soft-gray/60">
                  <MapPin className="h-3.5 w-3.5 text-gold/60" />
                  {property.location}
                </p>

                <div className="mt-4 flex items-center gap-6 text-sm text-soft-gray/50">
                  {property.beds > 0 && (
                    <span className="flex items-center gap-1.5">
                      <BedDouble className="h-4 w-4 text-gold/50" />
                      {property.beds} Beds
                    </span>
                  )}
                  <span className="flex items-center gap-1.5">
                    <Bath className="h-4 w-4 text-gold/50" />
                    {property.baths} Baths
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Maximize className="h-4 w-4 text-gold/50" />
                    {property.sqft.toLocaleString()} sqft
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {property.features.map((feature) => (
                    <span
                      key={feature}
                      className="rounded-full border border-gold/10 px-3 py-1 text-xs text-soft-gray/60"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                <Button
                  variant="ghost"
                  className="mt-6 gap-2 p-0 text-gold hover:bg-transparent"
                  data-cursor="pointer"
                >
                  View Details
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </Button>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button variant="outline" size="lg" data-cursor="pointer">
            View All Properties
          </Button>
        </div>
      </div>
    </section>
  );
}
