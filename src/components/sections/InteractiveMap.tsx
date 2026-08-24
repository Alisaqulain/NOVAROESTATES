"use client";

import { MapPin } from "lucide-react";
import { mapLocations } from "@/lib/data";
import { CONTACT } from "@/lib/contact";
import { SectionHeading } from "@/components/animations/Counter";

export default function InteractiveMap() {
  const location = mapLocations[0];

  return (
    <section id="map" className="section-padding relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Location"
          title="Shriram Sahaana, Karnataka"
          description="Premium residential community in Jala Hobli, Bengaluru North, Karnataka."
        />

        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl glass-strong luxury-shadow sm:aspect-[16/9] sm:rounded-3xl">
          <iframe
            title="Shriram Sahaana location map, Karnataka"
            src="https://www.google.com/maps?q=Bagalur+Jala+Hobli+Bengaluru+North+Karnataka&output=embed"
            className="absolute inset-0 h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />

          <div className="absolute bottom-4 left-4 right-4 rounded-2xl glass-strong p-4 sm:bottom-6 sm:left-6 sm:max-w-md sm:p-5">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold">
                <MapPin className="h-5 w-5 text-emerald-deep" />
              </div>
              <div>
                <p className="font-serif text-lg text-white">{location.name}</p>
                <p className="mt-1 text-xs text-soft-gray/60 sm:text-sm">{CONTACT.address}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
