"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin, Calendar, Building } from "lucide-react";
import { projects } from "@/lib/data";
import { SectionHeading } from "@/components/animations/Counter";

gsap.registerPlugin(ScrollTrigger);

export default function FeaturedProjects() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  useEffect(() => {
    if (!scrollRef.current || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(scrollRef.current, {
        x: () => -(scrollRef.current!.scrollWidth - window.innerWidth + 100),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 20%",
          end: () => `+=${scrollRef.current!.scrollWidth}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 mb-16">
        <SectionHeading
          subtitle="Signature Developments"
          title="Featured Projects"
          description="Landmark developments that set new standards in luxury architecture."
        />
      </div>

      <div ref={scrollRef} className="flex gap-6 px-6 lg:px-8">
        {projects.map((project, i) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.1, duration: 0.6 }}
            className="group relative w-[85vw] max-w-[500px] shrink-0 overflow-hidden rounded-3xl luxury-shadow"
            style={{ perspective: "1000px" }}
          >
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src={project.image}
                alt={project.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="500px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-bg-dark/30 to-transparent" />

              <div className="absolute top-4 left-4">
                <span className="glass rounded-full px-4 py-1.5 text-xs text-gold">
                  {project.status}
                </span>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <h3 className="font-serif text-2xl text-white transition-colors group-hover:text-gold md:text-3xl">
                  {project.name}
                </h3>
                <div className="mt-3 space-y-2">
                  <p className="flex items-center gap-2 text-sm text-soft-gray/60">
                    <MapPin className="h-3.5 w-3.5 text-gold/50" />
                    {project.location}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-soft-gray/50">
                    <span className="flex items-center gap-1.5">
                      <Building className="h-3.5 w-3.5" />
                      {project.units} Units
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5" />
                      {project.completion}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
