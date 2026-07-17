"use client";

import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Play } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import Counter from "@/components/animations/Counter";
import { useIsMobile } from "@/hooks/useMediaQuery";

const Particles3D = dynamic(() => import("@/components/Particles3D"), {
  ssr: false,
});

const heroStats = [
  { value: 850, suffix: "+", label: "Properties" },
  { value: 20, suffix: "+", label: "Years" },
  { value: 5000, suffix: "+", label: "Cr Sold" },
];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const isMobile = useIsMobile();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", isMobile ? "15%" : "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, isMobile ? 1.05 : 1.1]);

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
      className="relative flex min-h-[100dvh] items-end overflow-hidden"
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
        <div className="absolute inset-0 bg-gradient-to-b from-bg-dark/70 via-bg-dark/40 to-bg-dark" />
        <div className="absolute inset-0 bg-gradient-to-r from-bg-dark/90 via-bg-dark/30 to-transparent md:from-bg-dark/80" />
      </motion.div>

      {!isMobile && <Particles3D className="z-[1]" />}

      <div className="noise-overlay absolute inset-0 z-[2]" />

      <motion.div
        style={{ opacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-28 pt-28 sm:px-6 sm:pb-32 sm:pt-36 md:pb-40 md:pt-40 lg:px-8"
      >
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4 }}
            className="mb-4 flex items-center gap-3 md:mb-6"
          >
            <div className="h-[1px] w-8 gold-gradient md:w-12" />
            <span className="text-[10px] tracking-[0.25em] text-gold uppercase sm:text-xs sm:tracking-[0.4em]">
              Luxury Redefined
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.5, ease: [0.76, 0, 0.24, 1] }}
            className="font-serif text-[2.25rem] leading-[1.08] text-white sm:text-5xl md:text-7xl lg:text-8xl"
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
            className="mt-5 max-w-xl text-base leading-relaxed text-soft-gray/70 sm:mt-8 sm:text-lg md:text-xl"
          >
            Discover India&apos;s most exclusive properties. Curated for those
            who demand nothing less than perfection.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.9 }}
            className="mt-7 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
          >
            <Button size="lg" className="w-full sm:w-auto" asChild data-cursor="pointer">
              <Link href="#properties">Explore Properties</Link>
            </Button>
            <Button
              variant="glass"
              size="lg"
              className="w-full gap-3 sm:w-auto"
              data-cursor="pointer"
            >
              <Play className="h-4 w-4 fill-current" />
              Watch Film
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.1 }}
          className="mt-10 grid grid-cols-3 gap-2 sm:mt-16 sm:gap-4 md:mt-20 md:max-w-lg md:gap-6"
        >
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
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-24 left-1/2 z-10 hidden -translate-x-1/2 md:bottom-8 md:block"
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
