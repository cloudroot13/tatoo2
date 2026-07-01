"use client";

import { motion } from 'framer-motion';
import { ReactLenis } from 'lenis/react';

// Components
import LoadingScreen from '@/components/ui/loading-screen';
import Navigation from '@/components/ui/navigation';
import CustomCursor from '@/components/cursor/custom-cursor';
import HeroSection from '@/components/sections/hero-section';
import AboutSection from '@/components/sections/about-section';
import PortfolioSection from '@/components/sections/portfolio-section';
import ProcessSection from '@/components/sections/process-section';
import ServicesSection from '@/components/sections/services-section';
import TestimonialsSection from '@/components/sections/testimonials-section';
import FAQSection from '@/components/sections/faq-section';
import ContactSection from '@/components/sections/contact-section';
import Footer from '@/components/sections/footer';

export default function Home() {
  return (
    <ReactLenis
      root
      options={{
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
      }}
    >
      {/* Loading screen */}
      <LoadingScreen />

      {/* Custom cursor */}
      <div className="hidden md:block">
        <CustomCursor />
      </div>

      {/* Noise overlay */}
      <div className="noise-overlay" />

      {/* Navigation */}
      <Navigation />

      {/* Main content */}
      <main className="relative">
        {/* Hero */}
        <HeroSection />

        {/* Section divider */}
        <div className="relative h-32 bg-gradient-to-b from-transparent via-black/50 to-black">
          <div className="absolute inset-x-0 top-1/2 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        </div>

        {/* About */}
        <AboutSection />

        {/* Section break */}
        <div className="py-16">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"
          />
        </div>

        {/* Portfolio */}
        <PortfolioSection />

        {/* Process */}
        <ProcessSection />

        {/* Services */}
        <ServicesSection />

        {/* Testimonials */}
        <TestimonialsSection />

        {/* FAQ */}
        <FAQSection />

        {/* Contact */}
        <ContactSection />

        {/* Footer */}
        <Footer />
      </main>
    </ReactLenis>
  );
}
