import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { HeroSection } from "@/sections/hero-section";
import { CaseStudiesSection } from "@/sections/case-studies-section";
import { ServicesSection } from "@/sections/services-section";
import { BenefitsSection } from "@/sections/benefits-section";
import { ProcessSection } from "@/sections/process-section";
import { TestimonialsSection } from "@/sections/testimonials-section";
import { CTASection } from "@/sections/cta-section";
import { ContactSection } from "@/sections/contact-section";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <CaseStudiesSection />
        <ServicesSection />
        <BenefitsSection />
        <ProcessSection />
        <TestimonialsSection />
        <CTASection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
