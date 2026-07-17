"use client";

import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Play } from "lucide-react";
import dynamic from "next/dynamic";
import { Button } from "@/components/ui/button";
import Counter from "@/components/animations/Counter";

const Particles3D = dynamic(() => import("@/components/Particles3D"), {
  ssr: false,
});

const heroStats = [
  { value: 850, suffix: "+", label: "Luxury Properties" },
  { value: 20, suffix: "+", label: "Years Legacy" },
  { value: 5000, suffix: "+", label: "Cr Transacted" },
];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  useEffect(() => {
    const video = document.querySelector("#hero-video") as HTMLVideoElement;
    if (video) {
      video.play().catch(() => {});
    }
  }, []);

  return (
    <section
      ref={ref}
      id="hero"
      className="relative flex min-h-screen items-end overflow-hidden"
    >
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <video
          id="hero-video"
          autoPlay
          muted
          loop
          playsInline
          poster="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80"
          className="h-full w-full object-cover"
        >
          <source
            src="https://videos.pexels.com/video-files/3129671/3129671-uhd_2560_1440_25fps.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-bg-dark/60 via-bg-dark/30 to-bg-dark" />
        <div className="absolute inset-0 bg-gradient-to-r from-bg-dark/80 via-transparent to-transparent" />
      </motion.div>

      <Particles3D className="z-[1]" />

      <div className="noise-overlay absolute inset-0 z-[2]" />

      <motion.div
        style={{ opacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-32 pt-40 lg:px-8 lg:pb-40"
      >
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4 }}
            className="mb-6 flex items-center gap-3"
          >
            <div className="h-[1px] w-12 gold-gradient" />
            <span className="text-xs tracking-[0.4em] text-gold uppercase">
              Luxury Redefined
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.5, ease: [0.76, 0, 0.24, 1] }}
            className="font-serif text-5xl leading-[1.1] text-white md:text-7xl lg:text-8xl"
          >
            Where{" "}
            <span className="gold-text italic">Extraordinary</span>
            <br />
            Living Begins
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.7 }}
            className="mt-8 max-w-xl text-lg leading-relaxed text-soft-gray/70 md:text-xl"
          >
            Discover India&apos;s most exclusive properties. Curated for those
            who demand nothing less than perfection.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.9 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Button size="lg" data-cursor="pointer">
              Explore Properties
            </Button>
            <Button variant="glass" size="lg" className="gap-3" data-cursor="pointer">
              <Play className="h-4 w-4 fill-current" />
              Watch Film
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.1 }}
          className="mt-20 grid grid-cols-3 gap-6 md:max-w-lg"
        >
          {heroStats.map((stat) => (
            <div key={stat.label} className="glass rounded-2xl p-4 md:p-6">
              <p className="font-serif text-2xl text-gold md:text-3xl">
                <Counter end={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-1 text-xs text-soft-gray/50 md:text-sm">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-soft-gray/40"
        >
          <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
          <ArrowDown className="h-4 w-4" />
        </motion.div>
      </motion.div>
    </section>
  );
}
