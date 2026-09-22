"use client";

import { useEffect, useRef, useState } from "react";
import { ExternalLink, MapPin } from "lucide-react";
import { mapLocations } from "@/lib/data";
import { CONTACT } from "@/lib/contact";
import { BRAND } from "@/lib/brand";
import { SectionHeading } from "@/components/animations/Counter";

export default function InteractiveMap() {
  const location = mapLocations[0];
  const containerRef = useRef<HTMLDivElement>(null);
  const [showMap, setShowMap] = useState(false);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShowMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="map" className="section-padding relative">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Location"
          title={`${BRAND.name}, Karnataka`}
          description="KIADB Aerospace Park, Bagalur, North Bengaluru."
        />

        <div
          ref={containerRef}
          className="relative aspect-[4/3] overflow-hidden rounded-2xl glass-strong luxury-shadow sm:aspect-[21/9] sm:rounded-3xl"
        >
          {showMap ? (
            <iframe
              title={`${BRAND.name} location map, Karnataka`}
              src={CONTACT.mapsEmbed}
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          ) : (
            <div className="absolute inset-0 bg-emerald-deep/40" aria-hidden />
          )}

          <div className="absolute bottom-4 left-4 right-4 rounded-2xl glass-strong p-4 sm:bottom-6 sm:left-6 sm:max-w-md sm:p-5">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold">
                <MapPin className="h-5 w-5 text-emerald-deep" />
              </div>
              <div>
                <p className="font-serif text-lg text-white">{location.name}</p>
                <p className="mt-1 text-xs text-soft-gray/60 sm:text-sm">{CONTACT.address}</p>
                <a
                  href={CONTACT.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 text-xs text-gold transition-colors hover:text-gold-champagne sm:text-sm"
                >
                  Open in Google Maps
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
