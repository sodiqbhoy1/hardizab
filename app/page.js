import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import AboutPreview from "@/components/AboutPreview";
import Programs from "@/components/Programs";
import WhyChooseUs from "@/components/WhyChooseUs";
import GalleryPreview from "@/components/GalleryPreview";
import CTA from "@/components/CTA";
import Footer from "@/components/Footers";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats/>
        <AboutPreview/>
        <Programs/>
        <WhyChooseUs/>
        <GalleryPreview/>
        <CTA/>
        <Footer/>
      </main>
    </>
  );
}