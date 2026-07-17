import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileCTA from "@/components/MobileCTA";
import Hero from "@/components/sections/Hero";
import PropertySearch from "@/components/sections/PropertySearch";
import FeaturedProperties from "@/components/sections/FeaturedProperties";

const About = dynamic(() => import("@/components/sections/About"));
const WhyChooseUs = dynamic(() => import("@/components/sections/WhyChooseUs"));
const PropertyCategories = dynamic(() => import("@/components/sections/PropertyCategories"));
const FeaturedProjects = dynamic(() => import("@/components/sections/FeaturedProjects"));
const InteractiveMap = dynamic(() => import("@/components/sections/InteractiveMap"));
const VirtualTour = dynamic(() => import("@/components/sections/VirtualTour"));
const Testimonials = dynamic(() => import("@/components/sections/Testimonials"));
const AwardsSection = dynamic(() => import("@/components/sections/Awards"));
const InvestmentCalculator = dynamic(() => import("@/components/sections/InvestmentCalculator"));
const FAQ = dynamic(() => import("@/components/sections/FAQ"));
const Contact = dynamic(() => import("@/components/sections/Contact"));

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="noise-overlay relative">
        <Hero />
        <PropertySearch />
        <FeaturedProperties />
        <About />
        <WhyChooseUs />
        <PropertyCategories />
        <FeaturedProjects />
        <InteractiveMap />
        <VirtualTour />
        <Testimonials />
        <AwardsSection />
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
