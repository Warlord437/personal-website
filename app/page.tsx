import { PageShell } from "@/components/layout/page-shell";
import { BuildProcessSection } from "@/components/sections/build-process-section";
import { FeaturedCaseStudySection } from "@/components/sections/featured-case-study-section";
import { FeaturedProjectsShowcase } from "@/components/sections/featured-projects-showcase";
import { FooterCTA } from "@/components/sections/footer-cta";
import { HeroSection } from "@/components/sections/hero-section";
import { MyJourneySection } from "@/components/sections/my-journey-section";
import { ResearchSection } from "@/components/sections/research-section";
import { SelectedWritingSection } from "@/components/sections/selected-writing-section";

export default function HomePage() {
  return (
    <main className="relative overflow-x-clip">
      <HeroSection />
      <PageShell className="relative z-10 space-y-20 pb-10 sm:space-y-24 sm:pb-14">
        <MyJourneySection />
        <ResearchSection />
        <FeaturedProjectsShowcase />
        <BuildProcessSection />
        <FeaturedCaseStudySection />
        <SelectedWritingSection />
        <FooterCTA />
      </PageShell>
    </main>
  );
}
