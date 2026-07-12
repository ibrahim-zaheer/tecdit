import Header from "../components/sections/Header";
import Hero from "../components/sections/Hero";
import Problem from "../components/sections/Problem";
import Services from "../components/sections/Services";
import Process from "../components/sections/Process";
import PortfolioSection from "../components/sections/PortfolioSection";
import WhyChooseUs from "../components/sections/WhyChooseUs";
import TestimonialsSection from "../components/sections/TestimonialsSection";
import FaqSection from "../components/sections/FaqSection";
import FinalCta from "../components/sections/FinalCta";
import ContactSection from "../components/sections/ContactSection";
import Footer from "../components/sections/Footer";

export default function Home() {
  return (
    <>
      {/* 1. Header (Sticky navigation bar) */}
      <Header />

      <main className="flex-1">
        {/* 2. Hero Section (Benefit focus, CTAs, trust bar) */}
        <Hero />

        {/* 3. Problem/Agitation Section (Empathetic pain point analysis) */}
        <Problem />

        {/* 4. Services Section (Cards describing solutions, mid-page CTA banner) */}
        <Services />

        {/* 5. Process/How It Works Section (Horizontal/vertical timeline) */}
        <Process />

        {/* 6. Portfolio/Case Studies Section (Filters, Case study cards, Redesign slider, Details Modals) */}
        <PortfolioSection />

        {/* 7. Why Choose Us Section (Key trust points grid) */}
        <WhyChooseUs />

        {/* 8. Testimonials Section (Grid of formatted customer quotes) */}
        <TestimonialsSection />

        {/* 9. FAQ Section (Accordion of typical queries) */}
        <FaqSection />

        {/* 10. Final CTA Section (Dual CTA pre-footer callout) */}
        <FinalCta />

        {/* 11. Contact Page/Section (Calendly simulated booking, validated lead quote form) */}
        <ContactSection />
      </main>

      {/* 12. Footer (Copyright tags, navigation, contact data) */}
      <Footer />
    </>
  );
}
