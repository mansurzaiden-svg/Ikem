import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { AboutSection } from "@/components/about-section"
import { ChallengeSection } from "@/components/challenge-section"
import { TeamSection } from "@/components/team-section"
import { TechnologiesSection } from "@/components/technologies-section"
import { HowItWorks } from "@/components/process/how-it-works"
import { WorkGallery } from "@/components/work-gallery"
import { ApproachSection, ContactsSection, PartnersSection, SiteFooter } from "@/components/closing-sections"

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <ChallengeSection />
        <AboutSection />
        <TeamSection />
        <TechnologiesSection />
        <HowItWorks />
        <WorkGallery />
        <ApproachSection />
        <PartnersSection />
      </main>
      <ContactsSection />
      <SiteFooter />
    </>
  )
}
