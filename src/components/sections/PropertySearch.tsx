"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Search, MapPin, IndianRupee, BedDouble, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SectionHeading } from "@/components/animations/Counter";

const propertyTypes = ["All Types", "Villa", "Apartment", "Penthouse", "Commercial"];
const bedroomOptions = ["Any", "2+", "3+", "4+", "5+"];

const selectClass =
  "flex h-12 w-full rounded-xl border border-gold/15 bg-white/5 px-4 text-base text-white backdrop-blur-sm transition-all focus:border-gold/40 focus:outline-none focus:ring-2 focus:ring-gold/20 appearance-none";

export default function PropertySearch() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="search" className="relative -mt-12 section-padding pt-0 sm:-mt-16 md:-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="hidden md:block">
          <SectionHeading
            subtitle="Find Your Estate"
            title="Discover Your Perfect Property"
            description="Search through our curated collection of India's finest luxury properties."
          />
        </div>

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.76, 0, 0.24, 1] }}
          className="glass-strong luxury-shadow relative z-20 mx-auto max-w-5xl rounded-2xl p-5 sm:rounded-3xl sm:p-6 md:p-10"
        >
          <div className="mb-5 md:hidden">
            <p className="text-[10px] tracking-[0.2em] text-gold uppercase">Find Your Estate</p>
            <h2 className="mt-1 font-serif text-2xl text-white">Search Properties</h2>
          </div>

          <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-[10px] tracking-wider text-gold/80 uppercase sm:text-xs">
                <MapPin className="h-3.5 w-3.5" />
                Location
              </label>
              <Input placeholder="Mumbai, Delhi, Dubai..." className="text-base" />
            </div>
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-[10px] tracking-wider text-gold/80 uppercase sm:text-xs">
                <IndianRupee className="h-3.5 w-3.5" />
                Budget
              </label>
              <select className={selectClass}>
                <option value="" className="bg-emerald-deep">Any Budget</option>
                <option value="1-5" className="bg-emerald-deep">₹1 - 5 Cr</option>
                <option value="5-10" className="bg-emerald-deep">₹5 - 10 Cr</option>
                <option value="10-25" className="bg-emerald-deep">₹10 - 25 Cr</option>
                <option value="25+" className="bg-emerald-deep">₹25 Cr+</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-[10px] tracking-wider text-gold/80 uppercase sm:text-xs">
                <BedDouble className="h-3.5 w-3.5" />
                Bedrooms
              </label>
              <select className={selectClass}>
                {bedroomOptions.map((opt) => (
                  <option key={opt} value={opt} className="bg-emerald-deep">
                    {opt}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-[10px] tracking-wider text-gold/80 uppercase sm:text-xs">
                <Building2 className="h-3.5 w-3.5" />
                Property Type
              </label>
              <select className={selectClass}>
                {propertyTypes.map((type) => (
                  <option key={type} value={type} className="bg-emerald-deep">
                    {type}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-6 sm:mt-8">
            <Button size="lg" className="w-full gap-3 sm:w-auto sm:px-12 mx-auto flex">
              <Search className="h-4 w-4" />
              Search Properties
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
