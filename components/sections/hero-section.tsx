"use client";

import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import TattooMachineScene from '@/components/3d/tattoo-machine';
import MagneticButton from '@/components/ui/magnetic-button';
import { SplitText, FadeUp } from '@/components/ui/text-reveal';
import dynamic from 'next/dynamic';

const TattooMachineSceneDynamic = dynamic(
  () => import('@/components/3d/tattoo-machine'),
  { ssr: false }
);

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const height = containerRef.current.offsetHeight;
      const scrollTop = window.scrollY;
      const progress = Math.min(scrollTop / height, 1);
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative h-[200vh] overflow-hidden"
    >
      {/* Sticky content */}
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* 3D Scene */}
        <TattooMachineSceneDynamic scrollProgress={scrollProgress} />

        {/* Content overlay */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="container mx-auto px-4 pointer-events-auto">
            <div className="max-w-6xl mx-auto text-center">
              {/* Subtitle */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="mb-8"
              >
                <span className="text-xs uppercase tracking-[0.4em] text-white/50 font-light">
                  Exclusive tattoos with unique identity
                </span>
              </motion.div>

              {/* Main title */}
              <h1 className="relative">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5, duration: 1.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                  style={{
                    opacity: Math.max(0, 1 - scrollProgress * 2),
                  }}
                >
                  <span className="block text-[15vw] md:text-[12vw] lg:text-[10vw] font-display leading-none tracking-wider">
                    TATTOO
                  </span>
                  <span className="block text-[12vw] md:text-[10vw] lg:text-[8vw] font-editorial italic text-gradient-gold">
                    IS ART.
                  </span>
                </motion.div>
              </h1>

              {/* Tagline */}
              <motion.p
                className="mt-8 text-lg md:text-xl text-white/60 font-light max-w-xl mx-auto"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2, duration: 1 }}
                style={{
                  opacity: Math.max(0, 1 - scrollProgress * 2),
                }}
              >
                Where creativity meets skin. Every piece tells your story.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.5, duration: 1 }}
                style={{
                  opacity: Math.max(0, 1 - scrollProgress * 2),
                }}
              >
                <MagneticButton className="btn-premium btn-filled">
                  Book Appointment
                </MagneticButton>
                <MagneticButton
                  className="btn-premium"
                  href="https://instagram.com"
                >
                  Instagram
                </MagneticButton>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3, duration: 1 }}
          style={{
            opacity: Math.max(0, 1 - scrollProgress * 3),
          }}
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center text-white/40"
          >
            <span className="text-[10px] uppercase tracking-[0.3em] mb-2">Scroll</span>
            <div className="w-[1px] h-12 bg-gradient-to-b from-white/40 to-transparent" />
          </motion.div>
        </motion.div>

        {/* Decorative elements */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Corner lines */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 2, duration: 1.5 }}
            className="absolute top-8 left-8 w-24 h-[1px] bg-gradient-to-r from-white/30 to-transparent origin-left"
          />
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ delay: 2.1, duration: 1.5 }}
            className="absolute top-8 left-8 w-[1px] h-24 bg-gradient-to-b from-white/30 to-transparent origin-top"
          />
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 2.2, duration: 1.5 }}
            className="absolute bottom-8 right-8 w-24 h-[1px] bg-gradient-to-l from-white/30 to-transparent origin-right"
          />
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ delay: 2.3, duration: 1.5 }}
            className="absolute bottom-8 right-8 w-[1px] h-24 bg-gradient-to-t from-white/30 to-transparent origin-bottom"
          />
        </div>
      </div>
    </section>
  );
}
