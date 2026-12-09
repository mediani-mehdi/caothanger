import LenisProvider from "@/components/LenisProvider";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HeritageSplit from "@/components/HeritageSplit";
import CollectionStack from "@/components/CollectionStack";
import HerbMatchmaker from "@/components/HerbMatchmaker";
import RitualSelector from "@/components/RitualSelector";
import ProcessTimeline from "@/components/ProcessTimeline";
import TestimonialsMarquee from "@/components/TestimonialsMarquee";
import FooterCTA from "@/components/FooterCTA";

export default function Home() {
  return (
    <LenisProvider>
      <main className="relative min-h-screen bg-[#0c0a09] text-[#faf7f2] overflow-x-hidden selection:bg-[#c26d47] selection:text-white">
        <Navbar />
        <Hero />
        <HeritageSplit />
        <CollectionStack />
        <HerbMatchmaker />
        <RitualSelector />
        <ProcessTimeline />
        <TestimonialsMarquee />
        <FooterCTA />
      </main>
    </LenisProvider>
  );
}
