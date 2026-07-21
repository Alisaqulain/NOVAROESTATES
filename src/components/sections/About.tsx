"use client";

import Image from "next/image";
import { timeline, stats } from "@/lib/data";
import Counter, { SectionHeading } from "@/components/animations/Counter";
import { PROJECT_IMAGES } from "@/lib/images";
import { BRAND } from "@/lib/brand";

export default function About() {
  return (
    <section id="about" className="section-padding relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl sm:rounded-3xl">
              <Image
                src={PROJECT_IMAGES.bedroom}
                alt="E703 Shriram Sahaana bedroom interior"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/60 to-transparent" />
            </div>
            <div className="absolute -bottom-4 right-2 glass-strong luxury-shadow rounded-xl p-4 sm:-bottom-6 sm:right-0 sm:rounded-2xl sm:p-6 md:p-8">
              <p className="font-serif text-2xl text-gold sm:text-4xl">
                <Counter end={1450} suffix="+" />
              </p>
              <p className="mt-1 text-sm text-soft-gray/60">Sq.ft. Living Space</p>
            </div>
          </div>

          <div>
            <SectionHeading
              subtitle="About the Project"
              title="Premium Community Living in North Bangalore"
              description={`${BRAND.name} at Nagenahalli Gate offers a secure gated community with modern apartments, clubhouse, pool, and sports amenities on Doddaballapur Road.`}
              align="left"
            />

            <div className="glass rounded-2xl p-6 md:p-8">
              <p className="mb-3 text-sm tracking-wider text-gold uppercase">
                E703 Available Now
              </p>
              <p className="font-serif text-lg italic leading-relaxed text-soft-gray/80">
                &ldquo;Experience thoughtfully designed interiors, balcony views, and
                access to premium amenities in a well-connected North Bangalore
                location.&rdquo;
              </p>
              <div className="mt-4 flex items-center gap-3">
                <div className="relative h-10 w-10 overflow-hidden rounded-full">
                  <Image
                    src={PROJECT_IMAGES.lobby}
                    alt="Shriram Sahaana lobby"
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">E703 Shriram Sahaana</p>
                  <p className="text-xs text-soft-gray/50">Ready to Move</p>
                </div>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-gold/10 p-5">
                  <p className="font-serif text-2xl text-gold">
                    <Counter end={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-1 text-xs text-soft-gray/50">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 sm:mt-24 md:mt-32">
          <SectionHeading
            subtitle="Project Journey"
            title="Built for Modern Family Living"
          />

          <div className="relative pl-6 sm:pl-8">
            <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-gradient-to-b from-gold/40 via-gold/20 to-transparent md:left-1/2 md:-translate-x-1/2" />

            <div className="space-y-8 sm:space-y-12">
              {timeline.map((item, i) => (
                <div
                  key={item.year}
                  className={`relative flex flex-col gap-2 md:flex-row md:items-center ${
                    i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div className={`flex-1 ${i % 2 === 0 ? "md:text-right md:pr-12" : "md:text-left md:pl-12"}`}>
                    <span className="text-xs tracking-wider text-gold sm:text-sm">{item.year}</span>
                    <h3 className="mt-1 font-serif text-lg text-white sm:text-xl">{item.title}</h3>
                    <p className="mt-1.5 text-xs text-soft-gray/60 sm:mt-2 sm:text-sm">{item.description}</p>
                  </div>
                  <div className="absolute -left-[25px] top-1 z-10 h-3 w-3 rounded-full border-2 border-gold bg-bg-dark md:relative md:left-auto md:mx-auto md:h-4 md:w-4" />
                  <div className="hidden flex-1 md:block" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
