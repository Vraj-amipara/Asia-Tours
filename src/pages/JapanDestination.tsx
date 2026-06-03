import { HeroSection } from "../components/HeroSection.tsx";
import { ArtisanSection } from "../components/ArtisanSection.tsx";
import { AboutSection } from "../components/AboutSection.tsx";
import { IncludedSection } from "../components/IncludedSection.tsx";
import { ContactSection } from "../components/ContactSection.tsx";
import { Footer } from "../components/Footer.tsx";
import { JapanLettersSection } from "../components/JapanLettersSection.tsx";

export function JapanDestination() {
  return (
    <main className="bg-mist-black min-h-screen">
      <HeroSection />
      <ArtisanSection />
      <AboutSection />
      <IncludedSection />
      <JapanLettersSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
