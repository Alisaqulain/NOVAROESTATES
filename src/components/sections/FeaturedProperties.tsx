"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { Heart, MapPin, BedDouble, Bath, Maximize, ArrowUpRight } from "lucide-react";
import { properties } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import { SectionHeading } from "@/components/animations/Counter";
import { Button } from "@/components/ui/button";

function PropertyCard({
  property,
  index,
  isInView,
  wishlist,
  onToggleWishlist,
  className = "",
}: {
  property: (typeof properties)[0];
  index: number;
  isInView: boolean;
  wishlist: number[];
  onToggleWishlist: (id: number) => void;
  className?: string;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.7,
        delay: index * 0.1,
        ease: [0.76, 0, 0.24, 1],
      }}
      className={`group luxury-shadow hover:luxury-shadow-hover relative shrink-0 overflow-hidden rounded-2xl bg-bg-card transition-all duration-500 sm:rounded-3xl ${className}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/10]">
        <Image
          src={property.image}
          alt={property.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 768px) 85vw, 50vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-transparent to-transparent opacity-80" />

        <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
          <span className="glass rounded-full px-3 py-1 text-[10px] tracking-wider text-gold uppercase sm:px-4 sm:py-1.5 sm:text-xs">
            {property.type}
          </span>
        </div>

        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => onToggleWishlist(property.id)}
          className="absolute top-3 right-3 flex h-10 w-10 items-center justify-center rounded-full glass sm:top-4 sm:right-4"
          aria-label="Add to wishlist"
        >
          <Heart
            className={`h-4 w-4 transition-colors ${
              wishlist.includes(property.id) ? "fill-gold text-gold" : "text-white"
            }`}
          />
        </motion.button>

        <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4">
          <p className="font-serif text-2xl text-gold sm:text-3xl">
            {formatPrice(property.price)}
          </p>
        </div>
      </div>

      <div className="p-4 sm:p-6 md:p-8">
        <h3 className="font-serif text-xl text-white transition-colors group-hover:text-gold sm:text-2xl">
          {property.title}
        </h3>
        <p className="mt-1.5 flex items-center gap-2 text-xs text-soft-gray/60 sm:mt-2 sm:text-sm">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-gold/60" />
          {property.location}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-soft-gray/50 sm:mt-4 sm:gap-6 sm:text-sm">
          {property.beds > 0 && (
            <span className="flex items-center gap-1.5">
              <BedDouble className="h-3.5 w-3.5 text-gold/50" />
              {property.beds} Beds
            </span>
          )}
          <span className="flex items-center gap-1.5">
            <Bath className="h-3.5 w-3.5 text-gold/50" />
            {property.baths} Baths
          </span>
          <span className="flex items-center gap-1.5">
            <Maximize className="h-3.5 w-3.5 text-gold/50" />
            {property.sqft.toLocaleString()} sqft
          </span>
        </div>

        <div className="mt-3 hidden flex-wrap gap-2 sm:mt-4 sm:flex">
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
          className="mt-4 gap-2 p-0 text-sm text-gold hover:bg-transparent sm:mt-6"
        >
          View Details
          <ArrowUpRight className="h-4 w-4" />
        </Button>
      </div>
    </motion.article>
  );
}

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
    <section id="properties" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-deep/20 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Exclusive Collection"
          title="Featured Luxury Properties"
          description="Handpicked residences that define the pinnacle of luxury living."
        />

        {/* Mobile: horizontal swipe */}
        <div ref={ref} className="mobile-scroll-x -mx-4 px-4 md:hidden">
          {properties.map((property, i) => (
            <PropertyCard
              key={property.id}
              property={property}
              index={i}
              isInView={isInView}
              wishlist={wishlist}
              onToggleWishlist={toggleWishlist}
              className="w-[88vw] max-w-[360px]"
            />
          ))}
        </div>

        {/* Desktop: grid */}
        <div className="hidden gap-8 md:grid md:grid-cols-2">
          {properties.map((property, i) => (
            <PropertyCard
              key={property.id}
              property={property}
              index={i}
              isInView={isInView}
              wishlist={wishlist}
              onToggleWishlist={toggleWishlist}
            />
          ))}
        </div>

        <p className="mt-4 text-center text-[10px] tracking-widest text-soft-gray/30 uppercase md:hidden">
          Swipe to explore
        </p>

        <div className="mt-10 text-center sm:mt-12">
          <Button variant="outline" size="lg" className="w-full sm:w-auto">
            View All Properties
          </Button>
        </div>
      </div>
    </section>
  );
}
