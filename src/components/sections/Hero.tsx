"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowDown, MapPin } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import Counter from "@/components/animations/Counter";
import { PROJECT_IMAGES } from "@/lib/images";
import { BRAND } from "@/lib/brand";
import { CONTACT } from "@/lib/contact";

const heroStats = [
  { value: 3, suffix: "", label: "Layouts" },
  { value: 25, suffix: "+", label: "Amenities" },
  { value: 4, suffix: "", label: "BHK Max" },
];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);

  return (
    <section
      ref={ref}
      id="hero"
      className="relative flex min-h-[100dvh] items-end overflow-hidden"
    >
      <div className="absolute inset-0">
        <Image
          src={PROJECT_IMAGES.heroEntrance}
          alt={`${BRAND.name} gated entrance`}
          fill
          priority
          className="h-full w-full object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-bg-dark/70 via-bg-dark/40 to-bg-dark" />
        <div className="absolute inset-0 bg-gradient-to-r from-bg-dark/90 via-bg-dark/30 to-transparent md:from-bg-dark/80" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-28 pt-28 sm:px-6 sm:pb-32 sm:pt-36 md:pb-40 md:pt-40 lg:px-8">
        <div className="max-w-4xl animate-fade-in">
          <div className="mb-4 flex items-center gap-3 md:mb-6">
            <div className="h-[1px] w-8 gold-gradient md:w-12" />
            <span className="text-[10px] tracking-[0.25em] text-gold uppercase sm:text-xs sm:tracking-[0.4em]">
              {BRAND.tagline}
            </span>
          </div>

          <h1 className="font-serif text-[2.25rem] leading-[1.08] text-white sm:text-5xl md:text-7xl lg:text-8xl">
            Welcome to{" "}
            <span className="gold-text italic">{BRAND.name}</span>
            <br />
            Karnataka
          </h1>

          <p className="mt-5 flex items-start gap-2 max-w-2xl text-sm leading-relaxed text-soft-gray/70 sm:mt-8 sm:text-base">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold/70" />
            {CONTACT.address}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Button size="lg" className="w-full sm:w-auto" asChild>
              <Link href="#properties">View Layouts</Link>
            </Button>
            <Button variant="glass" size="lg" className="w-full sm:w-auto" asChild>
              <Link href="#gallery">See Gallery</Link>
            </Button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-3 gap-2 sm:mt-16 sm:gap-4 md:mt-20 md:max-w-lg md:gap-6">
          {heroStats.map((stat) => (
            <div
              key={stat.label}
              className="glass rounded-xl p-3 text-center sm:rounded-2xl sm:p-4 md:p-6"
            >
              <p className="font-serif text-lg text-gold sm:text-2xl md:text-3xl">
                <Counter end={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-0.5 text-[10px] text-soft-gray/50 sm:mt-1 sm:text-xs md:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-24 left-1/2 z-10 hidden -translate-x-1/2 md:bottom-8 md:block">
        <div className="flex flex-col items-center gap-2 text-soft-gray/40">
          <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
          <ArrowDown className="h-4 w-4" />
        </div>
      </div>
    </section>
  );
}
