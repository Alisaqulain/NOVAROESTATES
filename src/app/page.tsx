import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import PropertySearch from "@/components/sections/PropertySearch";
import FeaturedProperties from "@/components/sections/FeaturedProperties";
import About from "@/components/sections/About";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import PropertyCategories from "@/components/sections/PropertyCategories";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import InteractiveMap from "@/components/sections/InteractiveMap";
import VirtualTour from "@/components/sections/VirtualTour";
import InvestmentCalculator from "@/components/sections/InvestmentCalculator";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/Footer";
import MobileCTA from "@/components/MobileCTA";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const sent = (Array.isArray(params.sent) ? params.sent[0] : params.sent) === "1";

  return (
    <>
      <Navbar />
      <main className="relative">
        <Hero />
        <PropertySearch />
        <FeaturedProperties />
        <About />
        <WhyChooseUs />
        <PropertyCategories />
        <FeaturedProjects />
        <InteractiveMap />
        <VirtualTour />
        <InvestmentCalculator params={params} />
        <FAQ />
        <Contact sent={sent} />
      </main>
      <Footer />
      <MobileCTA />
      <div className="h-[72px] safe-bottom md:hidden" />
    </>
  );
}
