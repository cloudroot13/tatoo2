"use client";

import { useRef, useEffect, useState } from 'react';
import { motion, useInView, useAnimation, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';

const stats = [
  { number: 15, suffix: '+', label: 'Years Experience' },
  { number: 2500, suffix: '+', label: 'Tattoos Created' },
  { number: 50, suffix: '+', label: 'Awards Won' },
  { number: 100, suffix: '%', label: 'Client Satisfaction' },
];

function AnimatedNumber({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-32 md:py-48 overflow-hidden"
    >
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
            viewport={{ once: true, margin: '-100px' }}
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-sm">
              <Image
                src="https://images.pexels.com/photos/7041034/pexels-photo-7041034.jpeg"
                alt="Tattoo Artist"
                fill
                className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            </div>

            {/* Decorative frame */}
            <div className="absolute -inset-4 border border-white/10 rounded-sm -z-10" />
            <div className="absolute -inset-8 border border-white/5 rounded-sm -z-20" />
          </motion.div>

          {/* Content side */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <span className="text-xs uppercase tracking-[0.3em] text-white/40">
                About the Artist
              </span>
            </motion.div>

            <motion.h2
              className="text-4xl md:text-5xl lg:text-6xl font-editorial leading-tight"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <span className="text-gradient">Crafting Stories</span>
              <br />
              <span className="text-white/80">On Skin</span>
            </motion.h2>

            <motion.div
              className="space-y-6 text-white/60 leading-relaxed"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <p>
                With over 15 years of experience in the art of tattooing, I&apos;ve dedicated my life to transforming visions into permanent masterpieces. Each design is a unique collaboration, a story etched into skin with precision and passion.
              </p>
              <p>
                My approach combines traditional techniques with contemporary aesthetics, resulting in pieces that transcend time. From delicate fine-line work to bold traditional styles, every tattoo is crafted with the same level of dedication and artistry.
              </p>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-8 border-t border-white/10"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              viewport={{ once: true }}
            >
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl md:text-3xl font-display text-gradient-gold">
                    <AnimatedNumber target={stat.number} suffix={stat.suffix} />
                  </div>
                  <div className="text-xs uppercase tracking-wider text-white/40 mt-2">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Background elements */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-radial from-white/5 to-transparent pointer-events-none" />
    </section>
  );
}
