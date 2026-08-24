"use client";

import Image from "next/image";
import { galleryImages } from "@/lib/data";
import { SectionHeading } from "@/components/animations/Counter";
import { BRAND } from "@/lib/brand";

export default function VirtualTour() {
  const featured = galleryImages[0];

  return (
    <section id="gallery" className="section-padding relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Property Name"
          title={BRAND.propertyName}
          description="Real photos of the entrance, clubhouse, pool, sports areas, and home interiors."
        />

        <div className="group relative aspect-video overflow-hidden rounded-3xl luxury-shadow">
          <Image
            src={featured.src}
            alt={featured.alt}
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-bg-dark/20" />

          <div className="absolute bottom-6 left-6 right-6">
            <p className="text-xs tracking-wider text-gold uppercase">Featured View</p>
            <h3 className="font-serif text-2xl text-white">{BRAND.propertyName}</h3>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {galleryImages.slice(1).map((image) => (
            <div key={image.src} className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
