import { MapPin } from "lucide-react";
import { mapLocations } from "@/lib/data";
import { CONTACT } from "@/lib/contact";
import { BRAND } from "@/lib/brand";
import { SectionHeading } from "@/components/SectionHeading";

export default function InteractiveMap() {
  const location = mapLocations[0];

  return (
    <section id="map" className="section-padding relative">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Location"
          title={`${BRAND.name}, Karnataka`}
          description="KIADB Aerospace Park, Bagalur, North Bengaluru."
        />

        <div className="relative flex aspect-[4/3] flex-col items-center justify-center overflow-hidden rounded-2xl glass-strong luxury-shadow sm:aspect-[21/9] sm:rounded-3xl">
          <div className="absolute inset-0 bg-emerald-deep/60" aria-hidden />
          <MapPin className="relative h-8 w-8 text-gold" />
          <p className="relative mt-3 font-serif text-lg text-white">{location.name}</p>
          <p className="relative mt-1 max-w-md px-6 text-center text-sm text-soft-gray/80">
            {CONTACT.address}
          </p>
          <a
            href={CONTACT.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="relative mt-4 inline-flex items-center justify-center rounded-full bg-gold px-6 py-3 text-sm font-medium text-emerald-deep transition-colors hover:bg-gold-champagne"
          >
            Open in Google Maps
          </a>
        </div>
      </div>
    </section>
  );
}
