import { HeroSection } from "../components/sections/HeroSection"
import { BrandIntroSection } from "../components/sections/BrandIntroSection"
import { ServicesSection } from "../components/sections/ServicesSection"
import { BenefitsSection } from "../components/sections/BenefitsSection"
import { TestimonialsSection } from "../components/sections/TestimonialsSection"
import { LocationSection } from "../components/sections/LocationSection"
import { FinalCtaSection } from "../components/sections/FinalCtaSection"
import { StickyBookingBar } from "../components/ui/StickyBookingBar"

export default function Home() {
  return (
    <>
      <HeroSection />
      <BrandIntroSection />
      <ServicesSection />
      <BenefitsSection />
      <TestimonialsSection />
      <LocationSection />
      <FinalCtaSection />
      <StickyBookingBar />
    </>
  )
}