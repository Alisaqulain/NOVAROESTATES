"use client";

import { useRef } from "react";
import Image from "next/image";
import { MapPin, Calendar, Building } from "lucide-react";
import { projects } from "@/lib/data";
import { SectionHeading } from "@/components/animations/Counter";

function ProjectCard({
  project,
  className = "",
}: {
  project: (typeof projects)[0];
  className?: string;
}) {
  return (
    <article
      className={`group relative overflow-hidden rounded-2xl luxury-shadow sm:rounded-3xl ${className}`}
    >
      <div className="relative aspect-[3/4] overflow-hidden">
        <Image
          src={project.image}
          alt={project.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          sizes="(max-width: 768px) 85vw, 500px"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-bg-dark/30 to-transparent" />

        <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
          <span className="glass rounded-full px-3 py-1 text-[10px] text-gold sm:px-4 sm:py-1.5 sm:text-xs">
            {project.status}
          </span>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 md:p-8">
          <h3 className="font-serif text-xl text-white transition-colors group-hover:text-gold sm:text-2xl md:text-3xl">
            {project.name}
          </h3>
          <div className="mt-2 space-y-1.5 sm:mt-3 sm:space-y-2">
            <p className="flex items-center gap-2 text-xs text-soft-gray/60 sm:text-sm">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-gold/50" />
              {project.location}
            </p>
            <div className="flex items-center gap-3 text-xs text-soft-gray/50 sm:gap-4 sm:text-sm">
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
    </article>
  );
}

export default function FeaturedProjects() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section id="projects" ref={sectionRef} className="section-padding relative">
      <div className="mx-auto mb-10 max-w-7xl px-4 sm:mb-16 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Signature Developments"
          title="Featured Projects"
          description="Landmark developments that set new standards in luxury architecture."
        />
      </div>

      <div className="mobile-scroll-x px-4 sm:px-6 md:mx-auto md:grid md:max-w-7xl md:grid-cols-2 md:gap-6 md:overflow-visible md:px-8 lg:grid-cols-4">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            className="w-[82vw] max-w-[340px] md:w-full md:max-w-none"
          />
        ))}
      </div>

      <p className="mt-4 text-center text-[10px] tracking-widest text-soft-gray/30 uppercase md:hidden">
        Swipe to explore
      </p>
    </section>
  );
}
