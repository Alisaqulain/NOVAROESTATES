"use client";

import Image from "next/image";
import { MapPin, Calendar, Building } from "lucide-react";
import { projects } from "@/lib/data";
import { SectionHeading } from "@/components/animations/Counter";
import { BRAND } from "@/lib/brand";
import { CONTACT } from "@/lib/contact";

function ProjectCard({ project }: { project: (typeof projects)[0] }) {
  return (
    <article className="group relative w-full overflow-hidden rounded-2xl luxury-shadow sm:rounded-3xl">
      <div className="relative aspect-[16/9] overflow-hidden sm:aspect-[21/9]">
        <Image
          src={project.image}
          alt={project.name}
          fill
          className="object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
          sizes="(max-width: 768px) 100vw, 1280px"
          loading="lazy"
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
            <p className="flex items-start gap-2 text-xs text-soft-gray/60 sm:text-sm">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold/50" />
              <a
                href={CONTACT.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-gold"
              >
                {project.location}
              </a>
            </p>
            <div className="flex items-center gap-3 text-xs text-soft-gray/50 sm:gap-4 sm:text-sm">
              <span className="flex items-center gap-1.5">
                <Building className="h-3.5 w-3.5" />
                {project.units} Layouts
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
  const project = projects[0];

  return (
    <section id="projects" className="section-padding relative">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Our Project"
          title={BRAND.name}
          description="Premium 3 BHK and 4 BHK high-rise apartments in North Bengaluru."
        />

        {project && <ProjectCard project={project} />}
      </div>
    </section>
  );
}
