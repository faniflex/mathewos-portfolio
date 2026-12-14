import dynamic from "next/dynamic";
import { AtelierCanvas } from "@/components/AtelierCanvas";
import { Hero } from "@/components/Hero";
import { TitleBlock } from "@/components/TitleBlock";

const Gallery = dynamic(() =>
  import("@/components/Gallery").then((m) => m.Gallery)
);
const Practice = dynamic(() =>
  import("@/components/Practice").then((m) => m.Practice)
);
const InTheStudio = dynamic(() =>
  import("@/components/InTheStudio").then((m) => m.InTheStudio)
);
const PartnerMarquee = dynamic(() =>
  import("@/components/PartnerMarquee").then((m) => m.PartnerMarquee)
);
const FeaturedIn = dynamic(() =>
  import("@/components/FeaturedIn").then((m) => m.FeaturedIn)
);
const Contact = dynamic(() =>
  import("@/components/Contact").then((m) => m.Contact)
);
const Footer = dynamic(() =>
  import("@/components/Footer").then((m) => m.Footer)
);

export default function HomePage() {
  return (
    <AtelierCanvas>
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
    </AtelierCanvas>
  );
}
