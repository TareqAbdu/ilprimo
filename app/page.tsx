import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { HeroSlider } from "@/components/sections/hero-slider"
import { ServicesSection } from "@/components/sections/services"
import { CTASection } from "@/components/sections/cta"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        {/* Hero Slider */}
        <HeroSlider />
        
        {/* Services Overview */}
        <ServicesSection />
        
        {/* Call to Action */}
        <CTASection />
      </main>
      
      <Footer />
      
      {/* WhatsApp Floating Button */}
      <WhatsAppButton />
    </div>
  )
}
