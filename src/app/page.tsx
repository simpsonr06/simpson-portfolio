import { HeroSection } from "@/components/hero/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ProjectsSection } from "@/components/projects/ProjectsSection";
import { ExpertiseSection } from "@/components/sections/ExpertiseSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ResearchSection } from "@/components/sections/ResearchSection";
import { WritingShelfSection } from "@/components/sections/WritingShelfSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { validatePortfolioData } from "@/lib/validateData";

export default function HomePage() {
  validatePortfolioData();

  return (
    <>
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <ExpertiseSection />
      <ExperienceSection />
      <ResearchSection />
      <WritingShelfSection />
      <ContactSection />
    </>
  );
}
