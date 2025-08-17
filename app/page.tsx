import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { UniversitiesSection } from "@/components/universities-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      <UniversitiesSection />
      <Footer />
    </div>
  )
}
