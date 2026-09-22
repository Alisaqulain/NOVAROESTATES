import Image from "next/image";
import Link from "next/link";
import Counter from "@/components/animations/Counter";
import { PROJECT_IMAGES } from "@/lib/images";
import { BRAND } from "@/lib/brand";
import { CONTACT } from "@/lib/contact";

const heroStats = [
  { value: 3, suffix: "", label: "Layouts" },
  { value: 30, suffix: "+", label: "Amenities" },
  { value: 4, suffix: "", label: "BHK Max" },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100dvh] items-end overflow-hidden"
    >
      <div className="absolute inset-0">
        <Image
          src={PROJECT_IMAGES.heroEntrance}
          alt="Driveway entrance to the Bagalur residential towers at dusk"
          fill
          priority
          fetchPriority="high"
          quality={70}
          className="h-full w-full object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-bg-dark/75 via-bg-dark/35 to-bg-dark/90" />
      </div>

      <div className="relative z-10 w-full px-4 pb-28 pt-28 sm:px-6 sm:pb-32 sm:pt-36 md:pb-40 md:pt-40 lg:px-10">
        <div className="max-w-4xl">
          <div className="mb-4 flex items-center gap-3 md:mb-6">
            <div className="h-[1px] w-8 gold-gradient md:w-12" />
            <span className="text-[10px] tracking-[0.25em] text-gold uppercase sm:text-xs sm:tracking-[0.35em]">
              {BRAND.tagline}
            </span>
          </div>

          <p className="text-sm tracking-[0.2em] text-soft-gray/80 uppercase sm:text-base">
            {BRAND.heroLead}
          </p>

          <h1 className="mt-3 font-serif text-[2rem] leading-[1.1] text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Explore <span className="italic text-gold">{BRAND.name}</span>
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-soft-gray/80 sm:mt-6 sm:text-lg">
            {BRAND.heroDescription}
          </p>

          <p className="mt-4 flex items-start gap-2 max-w-3xl text-sm leading-relaxed text-soft-gray/70 sm:mt-5 sm:text-base">
            <svg
              className="mt-0.5 h-4 w-4 shrink-0 text-gold/70"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <a
              href={CONTACT.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-gold"
            >
              {CONTACT.address}
            </a>
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Link
              href="#properties"
              className="inline-flex h-14 w-full items-center justify-center rounded-full bg-gold px-10 text-base font-medium text-emerald-deep transition-colors hover:bg-gold-champagne sm:w-auto max-md:h-12 max-md:px-8 max-md:text-sm"
            >
              View Layouts
            </Link>
            <Link
              href="#gallery"
              className="glass inline-flex h-14 w-full items-center justify-center rounded-full px-10 text-base font-medium text-white transition-colors hover:border-gold/40 sm:w-auto max-md:h-12 max-md:px-8 max-md:text-sm"
            >
              See Gallery
            </Link>
          </div>
        </div>

        <div className="mt-10 grid max-w-xl grid-cols-3 gap-2 sm:mt-16 sm:gap-4 md:mt-20 md:gap-6">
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
        </div>
      </div>

      <div className="absolute bottom-24 left-1/2 z-10 hidden -translate-x-1/2 md:bottom-8 md:block">
        <div className="flex flex-col items-center gap-2 text-soft-gray/40">
          <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
          <svg
            className="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="M12 5v14" />
            <path d="m19 12-7 7-7-7" />
          </svg>
        </div>
      </div>
    </section>
  );
}
