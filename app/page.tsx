import Hero from "@/components/Hero";
import StatBand from "@/components/StatBand";
import WhyUs from "@/components/WhyUs";
import Programs from "@/components/Programs";
import SkinProcess from "@/components/SkinProcess";
import Trainers from "@/components/Trainers";
import Testimonials from "@/components/Testimonials";
import Gallery from "@/components/Gallery";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <>
      <Hero />
      <StatBand />
      <WhyUs />
      <Programs />
      <SkinProcess />
      <Trainers />
      <Testimonials />
      <Gallery />
      <ContactSection />
    </>
  );
}
