import { HeroSection } from "../components/sections/HeroSection"
import { ServicesSection } from "../components/sections/ServicesSection"
import { BenefitsSection } from "../components/sections/BenefitsSection"
import { TestimonialsSection } from "../components/sections/TestimonialsSection"
import { LocationSection } from "../components/sections/LocationSection"
import { FinalCtaSection } from "../components/sections/FinalCtaSection"

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <BenefitsSection />
      <TestimonialsSection />
      <LocationSection />
      <FinalCtaSection />
    </>
  )
}