import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { TitleBlock } from "@/components/TitleBlock";
import { Gallery } from "@/components/Gallery";
import { Practice } from "@/components/Practice";
import { InTheStudio } from "@/components/InTheStudio";
import { PartnerMarquee } from "@/components/PartnerMarquee";
import { FeaturedIn } from "@/components/FeaturedIn";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <TitleBlock />
        <Gallery />
        <Practice />
        <InTheStudio />
        <PartnerMarquee />
        <FeaturedIn />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
