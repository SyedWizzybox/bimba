import { HeroSection } from "@/features/landing/components/HeroSection";
import { MarqueeStrip } from "@/features/landing/components/MarqueeStrip";
import { ServicesSection } from "@/features/landing/components/ServicesSection";
import { BenefitsSection } from "@/features/landing/components/BenefitsSection";
import { WhyBimbaSection } from "@/features/landing/components/WhyBimbaSection";
import { NumerologySection } from "@/features/landing/components/NumerologySection";
import { PricingSection } from "@/features/landing/components/PricingSection";
import { GallerySection } from "@/features/landing/components/GallerySection";
import { EventsSection } from "@/features/landing/components/EventsSection";
import { TestimonialsSection } from "@/features/landing/components/TestimonialsSection";
import { AboutSection } from "@/features/landing/components/AboutSection";
import { ProcessSection } from "@/features/landing/components/ProcessSection";
import { FAQSection } from "@/features/landing/components/FAQSection";
import { BookingSection } from "@/features/booking/components/BookingSection";
import { NewsletterSection } from "@/features/newsletter/components/NewsletterSection";
export function HomePage() {
  return (
    <>
      <HeroSection />
      <MarqueeStrip />
      <ServicesSection />
      <BenefitsSection />
      <WhyBimbaSection />
      <NumerologySection />
      <PricingSection />
      <GallerySection />
      <EventsSection />
      <TestimonialsSection />
      <AboutSection />
      <ProcessSection />
      <FAQSection />
      {/* <BookingSection /> */}
      {/* <NewsletterSection /> */}
    </>
  );
}
