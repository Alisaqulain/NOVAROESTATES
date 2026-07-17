"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Search, MapPin, IndianRupee, BedDouble, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SectionHeading } from "@/components/animations/Counter";

const propertyTypes = ["All Types", "Villa", "Apartment", "Penthouse", "Commercial"];
const bedroomOptions = ["Any", "2+", "3+", "4+", "5+"];

export default function PropertySearch() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="search" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          subtitle="Find Your Estate"
          title="Discover Your Perfect Property"
          description="Search through our curated collection of India's finest luxury properties."
        />

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.76, 0, 0.24, 1] }}
          className="glass-strong luxury-shadow mx-auto max-w-5xl rounded-3xl p-6 md:p-10"
        >
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-xs tracking-wider text-gold/80 uppercase">
                <MapPin className="h-3.5 w-3.5" />
                Location
              </label>
              <Input placeholder="Mumbai, Delhi, Dubai..." />
            </div>
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-xs tracking-wider text-gold/80 uppercase">
                <IndianRupee className="h-3.5 w-3.5" />
                Budget
              </label>
              <select className="flex h-12 w-full rounded-xl border border-gold/15 bg-white/5 px-4 text-sm text-white backdrop-blur-sm transition-all focus:border-gold/40 focus:outline-none focus:ring-2 focus:ring-gold/20">
                <option value="" className="bg-emerald-deep">Any Budget</option>
                <option value="1-5" className="bg-emerald-deep">₹1 - 5 Cr</option>
                <option value="5-10" className="bg-emerald-deep">₹5 - 10 Cr</option>
                <option value="10-25" className="bg-emerald-deep">₹10 - 25 Cr</option>
                <option value="25+" className="bg-emerald-deep">₹25 Cr+</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-xs tracking-wider text-gold/80 uppercase">
                <BedDouble className="h-3.5 w-3.5" />
                Bedrooms
              </label>
              <select className="flex h-12 w-full rounded-xl border border-gold/15 bg-white/5 px-4 text-sm text-white backdrop-blur-sm transition-all focus:border-gold/40 focus:outline-none focus:ring-2 focus:ring-gold/20">
                {bedroomOptions.map((opt) => (
                  <option key={opt} value={opt} className="bg-emerald-deep">
                    {opt}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-xs tracking-wider text-gold/80 uppercase">
                <Building2 className="h-3.5 w-3.5" />
                Property Type
              </label>
              <select className="flex h-12 w-full rounded-xl border border-gold/15 bg-white/5 px-4 text-sm text-white backdrop-blur-sm transition-all focus:border-gold/40 focus:outline-none focus:ring-2 focus:ring-gold/20">
                {propertyTypes.map((type) => (
                  <option key={type} value={type} className="bg-emerald-deep">
                    {type}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-8 flex justify-center">
            <Button size="lg" className="gap-3 px-12" data-cursor="pointer">
              <Search className="h-4 w-4" />
              Search Properties
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
