"use client";

import { useState } from "react";
import Image from "next/image";
import { MapPin, BedDouble, Bath, Maximize, ArrowUpRight } from "lucide-react";
import { properties } from "@/lib/data";
import { SectionHeading } from "@/components/animations/Counter";
import { Button } from "@/components/ui/button";
import { BRAND } from "@/lib/brand";

function LayoutCard({
  property,
  className = "",
}: {
  property: (typeof properties)[0];
  className?: string;
}) {
  return (
    <article
      className={`group relative overflow-hidden rounded-2xl bg-bg-card luxury-shadow sm:rounded-3xl ${className}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/10]">
        <Image
          src={property.image}
          alt={property.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          sizes="(max-width: 768px) 85vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-transparent to-transparent opacity-80" />

        <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
          <span className="glass rounded-full px-3 py-1 text-[10px] tracking-wider text-gold uppercase sm:px-4 sm:py-1.5 sm:text-xs">
            {property.type}
          </span>
        </div>

        <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4">
          <p className="font-serif text-2xl text-gold sm:text-3xl">
            {property.sqft.toLocaleString()} sq.ft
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
          <span className="flex items-center gap-1.5">
            <BedDouble className="h-3.5 w-3.5 text-gold/50" />
            {property.beds} Beds
          </span>
          <span className="flex items-center gap-1.5">
            <Bath className="h-3.5 w-3.5 text-gold/50" />
            {property.baths} Baths
          </span>
          <span className="flex items-center gap-1.5">
            <Maximize className="h-3.5 w-3.5 text-gold/50" />
            {property.sqft.toLocaleString()} sqft
          </span>
        </div>

        <div className="mt-3 flex flex-wrap gap-2 sm:mt-4">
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
          asChild
        >
          <a href="#contact">
            Enquire Now
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </Button>
      </div>
    </article>
  );
}

export default function FeaturedProperties() {
  return (
    <section id="properties" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-deep/20 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Apartment Layouts"
          title={`${BRAND.name} — 3 Layout Options`}
          description="One premium property with three thoughtfully designed layouts in Jala Hobli, Karnataka."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {properties.map((property) => (
            <LayoutCard key={property.id} property={property} />
          ))}
        </div>
      </div>
    </section>
  );
}
