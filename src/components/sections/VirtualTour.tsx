"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { Play, Maximize2 } from "lucide-react";
import { SectionHeading } from "@/components/animations/Counter";

export default function VirtualTour() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="virtual-tour" className="section-padding relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Experience Luxury"
          title="Virtual Property Tour"
          description="Step inside our flagship properties from anywhere in the world."
        />

        <motion.div
          ref={ref}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="group relative aspect-video overflow-hidden rounded-3xl luxury-shadow"
        >
          <Image
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1400&q=80"
            alt="Virtual tour preview"
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-bg-dark/40 transition-colors group-hover:bg-bg-dark/30" />

          <div className="absolute inset-0 flex items-center justify-center">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="flex h-20 w-20 items-center justify-center rounded-full glass-strong gold-glow"
              data-cursor="pointer"
              aria-label="Play virtual tour"
            >
              <Play className="h-8 w-8 fill-gold text-gold ml-1" />
            </motion.button>
          </div>

          <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
            <div>
              <p className="text-xs tracking-wider text-gold uppercase">360° Tour</p>
              <h3 className="font-serif text-2xl text-white">Novaro Residences</h3>
            </div>
            <button
              className="flex h-10 w-10 items-center justify-center rounded-full glass"
              data-cursor="pointer"
              aria-label="Fullscreen"
            >
              <Maximize2 className="h-4 w-4 text-white" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
