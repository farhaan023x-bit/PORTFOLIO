import { getPublicAssetAvailability } from "@/lib/assets";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { StatementSection } from "@/components/sections/statement";
import { AboutSection } from "@/components/sections/about";
import { ProjectsSection } from "@/components/sections/projects";
import { InternshipsSection } from "@/components/sections/internships";
import { HonorsSection } from "@/components/sections/honors";
import { SkillsSection } from "@/components/sections/skills";
import { ContactSection } from "@/components/sections/contact";

export default function HomePage() {
  const assets = getPublicAssetAvailability();

  return (
    <>
      <a
        href="#main-content"
        className="bg-inverted-bg text-inverted-fg sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:px-5 focus:py-3 focus:text-sm focus:font-medium"
      >
        Skip to content
      </a>

      <Navbar resumeAvailable={assets.resumeAvailable} />

      <main id="main-content" className="relative">
        <Hero
          resumeAvailable={assets.resumeAvailable}
          portraitSrc={assets.portraitSrc}
        />

        {/* Curtain container that slides smoothly up over the sticky Hero */}
        <div className="bg-bg relative z-10 shadow-[0_-24px_60px_rgba(0,0,0,0.22)]">
          <StatementSection />

          <AboutSection resumeAvailable={assets.resumeAvailable} />

          <ProjectsSection projectImages={assets.projectImages} />

          <InternshipsSection certificateImages={assets.certificateImages} />

          <HonorsSection certificateImages={assets.certificateImages} />

          <SkillsSection />

          <ContactSection />

          <Footer />
        </div>
      </main>
    </>
  );
}
