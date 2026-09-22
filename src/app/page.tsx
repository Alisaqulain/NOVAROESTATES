import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";

const Footer = dynamic(() => import("@/components/Footer"));
const MobileCTA = dynamic(() => import("@/components/MobileCTA"));
const PropertySearch = dynamic(() => import("@/components/sections/PropertySearch"));
const FeaturedProperties = dynamic(() => import("@/components/sections/FeaturedProperties"));
const About = dynamic(() => import("@/components/sections/About"));
const WhyChooseUs = dynamic(() => import("@/components/sections/WhyChooseUs"));
const PropertyCategories = dynamic(() => import("@/components/sections/PropertyCategories"));
const FeaturedProjects = dynamic(() => import("@/components/sections/FeaturedProjects"));
const InteractiveMap = dynamic(() => import("@/components/sections/InteractiveMap"));
const VirtualTour = dynamic(() => import("@/components/sections/VirtualTour"));
const InvestmentCalculator = dynamic(() => import("@/components/sections/InvestmentCalculator"));
const FAQ = dynamic(() => import("@/components/sections/FAQ"));
const Contact = dynamic(() => import("@/components/sections/Contact"));

export default function Home() {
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
        <InvestmentCalculator />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <MobileCTA />
      <div className="h-[72px] safe-bottom md:hidden" />
    </>
  );
}
