import { Search, MapPin, IndianRupee, BedDouble, Building2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { SectionHeading } from "@/components/SectionHeading";

const propertyTypes = ["All Types", "Villa", "Apartment", "Penthouse", "Commercial"];
const bedroomOptions = ["Any", "2+", "3+", "4+", "5+"];

const selectClass =
  "flex h-12 w-full rounded-xl border border-gold/15 bg-white/5 px-4 text-base text-white backdrop-blur-sm transition-all focus:border-gold/40 focus:outline-none focus:ring-2 focus:ring-gold/20 appearance-none";

export default function PropertySearch() {
  return (
    <section id="search" className="relative -mt-12 section-padding pt-0 sm:-mt-16 md:-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="hidden md:block">
          <SectionHeading
            subtitle="Find Your Estate"
            title="Discover Your Perfect Property"
            description="Search through our curated collection of India's finest luxury properties."
          />
        </div>

        <form
          action="#properties"
          className="glass-strong luxury-shadow relative z-20 mx-auto max-w-5xl rounded-2xl p-5 sm:rounded-3xl sm:p-6 md:p-10"
        >
          <div className="mb-5 md:hidden">
            <p className="text-[10px] tracking-[0.2em] text-gold uppercase">Find Your Estate</p>
            <h2 className="mt-1 font-serif text-2xl text-white">Search Properties</h2>
          </div>

          <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-2">
              <label htmlFor="search-location" className="flex items-center gap-2 text-xs tracking-wider text-gold uppercase">
                <MapPin className="h-3.5 w-3.5" />
                Location
              </label>
              <Input id="search-location" placeholder="Mumbai, Delhi, Dubai..." className="text-base" name="location" />
            </div>
            <div className="space-y-2">
              <label htmlFor="search-budget" className="flex items-center gap-2 text-xs tracking-wider text-gold uppercase">
                <IndianRupee className="h-3.5 w-3.5" />
                Budget
              </label>
              <select id="search-budget" className={selectClass} name="budget" defaultValue="">
                <option value="" className="bg-emerald-deep">Any Budget</option>
                <option value="1-5" className="bg-emerald-deep">₹1 - 5 Cr</option>
                <option value="5-10" className="bg-emerald-deep">₹5 - 10 Cr</option>
                <option value="10-25" className="bg-emerald-deep">₹10 - 25 Cr</option>
                <option value="25+" className="bg-emerald-deep">₹25 Cr+</option>
              </select>
            </div>
            <div className="space-y-2">
              <label htmlFor="search-bedrooms" className="flex items-center gap-2 text-xs tracking-wider text-gold uppercase">
                <BedDouble className="h-3.5 w-3.5" />
                Bedrooms
              </label>
              <select id="search-bedrooms" className={selectClass} name="bedrooms" defaultValue="Any">
                {bedroomOptions.map((opt) => (
                  <option key={opt} value={opt} className="bg-emerald-deep">
                    {opt}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label htmlFor="search-type" className="flex items-center gap-2 text-xs tracking-wider text-gold uppercase">
                <Building2 className="h-3.5 w-3.5" />
                Property Type
              </label>
              <select id="search-type" className={selectClass} name="type" defaultValue="All Types">
                {propertyTypes.map((type) => (
                  <option key={type} value={type} className="bg-emerald-deep">
                    {type}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-6 sm:mt-8">
            <button
              type="submit"
              className="mx-auto flex h-14 w-full items-center justify-center gap-3 rounded-full bg-gold px-12 text-base font-medium text-emerald-deep transition-colors hover:bg-gold-champagne sm:w-auto max-md:h-12 max-md:text-sm"
            >
              <Search className="h-4 w-4" />
              Search Properties
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
