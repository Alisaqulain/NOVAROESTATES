"use client";

import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";

interface CounterProps {
  end: number;
  suffix?: string;
  duration?: number;
  className?: string;
}

export default function Counter({ end, suffix = "", duration = 2, className }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView || !ref.current) return;

    let start = 0;
    const increment = end / (duration * 60);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        start = end;
        clearInterval(timer);
      }
      if (ref.current) {
        ref.current.textContent = Math.floor(start).toLocaleString() + suffix;
      }
    }, 1000 / 60);

    return () => clearInterval(timer);
  }, [isInView, end, suffix, duration]);

  return (
    <span ref={ref} className={className}>
      0{suffix}
    </span>
  );
}

export function RevealText({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.76, 0, 0.24, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  subtitle,
  title,
  description,
  align = "center",
}: {
  subtitle?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      className={`mb-10 md:mb-16 ${align === "center" ? "text-center mx-auto max-w-3xl px-1" : "max-w-2xl"}`}
    >
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.5em" }}
          animate={isInView ? { opacity: 1, letterSpacing: "0.3em" } : {}}
          transition={{ duration: 1, delay: 0.1 }}
          className="mb-3 text-[10px] font-medium tracking-[0.2em] text-gold uppercase sm:mb-4 sm:text-xs sm:tracking-[0.3em]"
        >
          {subtitle}
        </motion.p>
      )}
      <h2 className="font-serif text-3xl text-white leading-tight text-balance sm:text-4xl md:text-5xl lg:text-6xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base text-soft-gray/70 leading-relaxed sm:mt-6 sm:text-lg">{description}</p>
      )}
      <div className={`mt-6 h-[1px] w-16 gold-gradient sm:mt-8 sm:w-24 ${align === "center" ? "mx-auto" : ""}`} />
    </motion.div>
  );
}
