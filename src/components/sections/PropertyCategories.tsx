import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { categories } from "@/lib/data";
import { SectionHeading } from "@/components/SectionHeading";

type Category = (typeof categories)[number];

function CategoryCard({ cat }: { cat: Category }) {
  const isSimple = "simple" in cat && cat.simple;

  return (
    <a
      href="#properties"
      className="group relative overflow-hidden rounded-2xl sm:rounded-3xl"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={cat.image}
          alt=""
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          sizes="(max-width: 768px) 100vw, 33vw"
          loading="lazy"
          quality={70}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-bg-dark/40 to-transparent" />

        <div className="absolute inset-0 flex flex-col justify-end p-5 sm:p-6">
          <div className="flex items-end justify-between gap-3">
            <div>
              {!isSimple && "count" in cat && cat.count && (
                <p className="text-[10px] tracking-wider text-gold/80 uppercase sm:text-xs">
                  {cat.count} {"countLabel" in cat && cat.countLabel ? cat.countLabel : ""}
                </p>
              )}
              <h3 className={`font-serif text-xl text-white transition-colors group-hover:text-gold sm:text-2xl ${!isSimple && "count" in cat ? "mt-1" : ""}`}>
                {cat.title}
              </h3>
              {!isSimple && "description" in cat && cat.description && (
                <p className="mt-1.5 max-w-xs text-xs text-soft-gray/60 sm:text-sm">
                  {cat.description}
                </p>
              )}
            </div>
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-gold/10 sm:h-10 sm:w-10">
              <ArrowUpRight className="h-4 w-4 text-gold" />
            </div>
          </div>
        </div>
      </div>
    </a>
  );
}

export default function PropertyCategories() {
  return (
    <section id="categories" className="section-padding relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Browse by Category"
          title="Property Categories"
          description="Explore apartments, lifestyle, and community spaces."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {categories.map((cat) => (
            <CategoryCard key={cat.id} cat={cat} />
          ))}
        </div>
      </div>
    </section>
  );
}
