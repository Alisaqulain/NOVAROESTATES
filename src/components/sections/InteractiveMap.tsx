"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin } from "lucide-react";
import { mapLocations } from "@/lib/data";
import { SectionHeading } from "@/components/animations/Counter";

export default function InteractiveMap() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [activeLocation, setActiveLocation] = useState<number | null>(null);

  return (
    <section id="map" className="section-padding relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Prime Locations"
          title="Explore Our Portfolio Map"
          description="Discover luxury properties across Mumbai's most prestigious neighborhoods."
        />

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="relative aspect-[4/3] overflow-hidden rounded-2xl glass-strong luxury-shadow sm:aspect-[16/9] sm:rounded-3xl md:aspect-[21/9]"
        >
          <div
            className="absolute inset-0 bg-cover bg-center opacity-30"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200&q=80')",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-deep/80 via-bg-dark/60 to-emerald-deep/80" />

          {/* Decorative grid lines */}
          <svg className="absolute inset-0 h-full w-full opacity-10">
            {Array.from({ length: 10 }).map((_, i) => (
              <line
                key={`h-${i}`}
                x1="0"
                y1={`${(i + 1) * 10}%`}
                x2="100%"
                y2={`${(i + 1) * 10}%`}
                stroke="#D4AF37"
                strokeWidth="0.5"
              />
            ))}
            {Array.from({ length: 10 }).map((_, i) => (
              <line
                key={`v-${i}`}
                x1={`${(i + 1) * 10}%`}
                y1="0"
                x2={`${(i + 1) * 10}%`}
                y2="100%"
                stroke="#D4AF37"
                strokeWidth="0.5"
              />
            ))}
          </svg>

          {mapLocations.map((loc, i) => {
            const positions = [
              { top: "25%", left: "30%" },
              { top: "45%", left: "55%" },
              { top: "35%", left: "20%" },
              { top: "55%", left: "70%" },
              { top: "30%", left: "80%" },
            ];
            const pos = positions[i] || { top: "50%", left: "50%" };

            return (
              <motion.div
                key={loc.id}
                className="absolute z-10"
                style={{ top: pos.top, left: pos.left }}
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ delay: 0.3 + i * 0.15, type: "spring" }}
                onMouseEnter={() => setActiveLocation(loc.id)}
                onMouseLeave={() => setActiveLocation(null)}
              >
                <motion.div
                  animate={{
                    scale: activeLocation === loc.id ? 1.2 : 1,
                  }}
                  className="relative cursor-pointer"
                  data-cursor="pointer"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gold shadow-[0_0_20px_rgba(212,175,55,0.5)]">
                    <MapPin className="h-4 w-4 text-emerald-deep" />
                  </div>
                  <motion.div
                    className="absolute inset-0 rounded-full border border-gold/40"
                    animate={{ scale: [1, 2, 1], opacity: [0.6, 0, 0.6] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />

                  {activeLocation === loc.id && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute top-full left-1/2 mt-2 -translate-x-1/2 whitespace-nowrap glass-strong rounded-xl px-4 py-3 text-center"
                    >
                      <p className="text-sm font-medium text-white">{loc.name}</p>
                      <p className="text-xs text-gold">{loc.properties} Properties</p>
                    </motion.div>
                  )}
                </motion.div>
              </motion.div>
            );
          })}

          {/* Connection lines */}
          <svg className="absolute inset-0 h-full w-full pointer-events-none">
            <motion.line
              x1="30%" y1="25%" x2="55%" y2="45%"
              stroke="rgba(212,175,55,0.2)"
              strokeWidth="1"
              strokeDasharray="4 4"
              initial={{ pathLength: 0 }}
              animate={isInView ? { pathLength: 1 } : {}}
              transition={{ duration: 1.5, delay: 0.5 }}
            />
            <motion.line
              x1="55%" y1="45%" x2="70%" y2="55%"
              stroke="rgba(212,175,55,0.2)"
              strokeWidth="1"
              strokeDasharray="4 4"
              initial={{ pathLength: 0 }}
              animate={isInView ? { pathLength: 1 } : {}}
              transition={{ duration: 1.5, delay: 0.8 }}
            />
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
