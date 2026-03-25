import { HeroSection } from "@/components/sections/hero-section";
import { AboutSection } from "@/components/sections/about-section";
import { MetricsSection } from "@/components/sections/metrics-section";
import { FeaturedProjectsSection } from "@/components/sections/featured-projects";
import { SkillsSection } from "@/components/sections/skills-section";
import { ApproachSection } from "@/components/sections/approach-section";
import { CTASection } from "@/components/sections/cta-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <MetricsSection />
      <FeaturedProjectsSection />
      <SkillsSection />
      <ApproachSection />
      <CTASection />
    </>
  );
}
