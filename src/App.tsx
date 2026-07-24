import React from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SocialProofBar } from './components/SocialProofBar';
import { ProblemSolutionSection } from './components/ProblemSolutionSection';
import { IngredientsSection } from './components/IngredientsSection';
import { BenefitsSection } from './components/BenefitsSection';
import { PricingSection } from './components/PricingSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { FloatingCtaBar } from './components/FloatingCtaBar';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white font-sans selection:bg-[#D00101] selection:text-white">
      {/* Sticky Navigation */}
      <Navbar />

      {/* Main Hero Section */}
      <main>
        <HeroSection />
        <SocialProofBar />
        <ProblemSolutionSection />
        <IngredientsSection />
        <BenefitsSection />
        <PricingSection />
        <TestimonialsSection />
        <FaqSection />
      </main>

      {/* Floating Bottom CTA */}
      <FloatingCtaBar />

      {/* Footer */}
      <Footer />
    </div>
  );
}
