import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { GallerySection } from "@/components/gallery-section"
import { ServicesSection } from "@/components/services-section"
import { StorySection } from "@/components/story-section"
import { EventsSection } from "@/components/events-section"
import { BookingSection } from "@/components/booking-section"
import { Footer } from "@/components/footer"
import { ParticleField } from "@/components/particle-field"
import { SectionDivider } from "@/components/section-divider"

export default function Page() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      {/* Global particle effect */}
      <ParticleField />

      {/* Navigation */}
      <Navigation />

      {/* Hero */}
      <HeroSection />

      {/* Divider */}
      <SectionDivider />

      {/* Gallery */}
      <GallerySection />

      {/* Divider */}
      <SectionDivider text="CRAFTSMANSHIP" />

      {/* Services */}
      <ServicesSection />

      {/* Divider */}
      <SectionDivider text="HERITAGE" />

      {/* Story */}
      <StorySection />

      {/* Divider */}
      <SectionDivider text="EXPERIENCE" />

      {/* Events */}
      <EventsSection />

      {/* Divider */}
      <SectionDivider text="BESPOKE" />

      {/* Booking */}
      <BookingSection />

      {/* Footer */}
      <Footer />
    </main>
  )
}
