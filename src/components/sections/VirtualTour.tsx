import Image from "next/image";
import { galleryImages } from "@/lib/data";
import { SectionHeading } from "@/components/SectionHeading";
import { BRAND } from "@/lib/brand";

export default function VirtualTour() {
  const featured = galleryImages[0];

  return (
    <section id="gallery" className="section-padding relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Property Name"
          title={BRAND.propertyName}
          description="Premium 3 BHK and 4 BHK high-rise apartments in North Bengaluru."
        />
      </div>

      <div className="relative mt-8 w-full">
        <div className="group relative aspect-[16/9] w-full overflow-hidden sm:aspect-[21/9]">
          <Image
            src={featured.src}
            alt="Twilight skyline of the high-rise towers and landscaped grounds"
            fill
            className="object-cover object-center"
            sizes="100vw"
            loading="lazy"
            quality={70}
          />
          <div className="absolute inset-0 bg-bg-dark/20" />

          <div className="absolute bottom-6 left-6 right-6 sm:bottom-10 sm:left-10">
            <p className="text-xs tracking-wider text-gold uppercase">Featured View</p>
            <h3 className="font-serif text-2xl text-white sm:text-3xl">{BRAND.propertyName}</h3>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {galleryImages.slice(1).map((image) => (
            <div key={image.src} className="relative aspect-[16/10] overflow-hidden rounded-2xl">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover object-center"
                sizes="(max-width: 768px) 50vw, 25vw"
                quality={65}
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
