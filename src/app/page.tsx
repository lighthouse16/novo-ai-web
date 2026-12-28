import { Navbar } from "@/components/layout/Navbar";
import { ContactFooterSection } from "@/components/layout/ContactFooterSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ProblemSection } from "@/components/sections/ProblemSection";
import { ClaimsIntelligenceSection } from "@/components/sections/ClaimsIntelligenceSection";
import { AbuseAndCostSection } from "@/components/sections/AbuseAndCostSection";
import { GlobalEvidenceSection } from "@/components/sections/GlobalEvidenceSection";
import { AudiencesSection } from "@/components/sections/AudiencesSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";

export default function HomePage() {
  return (
    <main className="min-h-screen w-full bg-white text-[#0b1c36]">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ProblemSection />
      <ClaimsIntelligenceSection />
      <AbuseAndCostSection />
      <GlobalEvidenceSection />
      <AudiencesSection />
      <TestimonialsSection />
      <ContactFooterSection />
    </main>
  );
}
