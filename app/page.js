import Hero from "./components/Hero";
import FeaturedSection from "./components/Features";
import AboutUs from "./components/AboutSection";
import ServicesSection from "./components/ServicesSection";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedSection />
      <AboutUs />
      <ServicesSection />
    </>
  );
}