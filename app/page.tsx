import Hero from "@/components/Hero";
import About from "@/components/About";
import MenuSection from "@/components/MenuSection";
import StoreInfoSection from "@/components/StoreInfoSection";
import GallerySection from "@/components/GallerySection";
import LocationSection from "@/components/LocationSection";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <MenuSection />
      <StoreInfoSection />
      <GallerySection />
      <LocationSection />
    </>
  );
}
