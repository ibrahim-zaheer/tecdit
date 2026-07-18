import Header from "../components/sections/Header";
import Hero from "../components/sections/Hero";
import Problem from "../components/sections/Problem";
import DesignScience from "../components/sections/DesignScience";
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

        {/* 4. Design Science Section (Our core authority conversion principles) */}
        <DesignScience />

        {/* 5. Services Section (Cards describing solutions, mid-page CTA banner) */}
        <Services />

        {/* 6. Process/How It Works Section (Horizontal/vertical timeline) */}
        <Process />

        {/* 7. Portfolio/Case Studies Section (Filters, Case study cards, Redesign slider, Details Modals) */}
        <PortfolioSection />

        {/* 8. Why Choose Us Section (Key trust points grid) */}
        <WhyChooseUs />

        {/* 9. Testimonials Section (Grid of formatted customer quotes) */}
        <TestimonialsSection />

        {/* 10. FAQ Section (Accordion of typical queries) */}
        <FaqSection />

        {/* 11. Final CTA Section (Dual CTA pre-footer callout) */}
        <FinalCta />

        {/* 12. Contact Page/Section (Calendly simulated booking, validated lead quote form) */}
        <ContactSection />
      </main>

      {/* 13. Footer (Copyright tags, navigation, contact data) */}
      <Footer />
    </>
  );
}
