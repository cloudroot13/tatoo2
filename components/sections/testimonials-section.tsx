"use client";

import { useRef, useEffect, useState } from 'react';
import { motion, useInView, animate } from 'framer-motion';

const testimonials = [
  {
    id: 1,
    quote: "An absolute master of the craft. My sleeve exceeded all expectations. The attention to detail is unparalleled.",
    author: "Marcus Chen",
    role: "Creative Director",
    image: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg",
  },
  {
    id: 2,
    quote: "The entire experience was transformative. From consultation to final result, every moment was handled with care.",
    author: "Sophie Williams",
    role: "Fashion Designer",
    image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg",
  },
  {
    id: 3,
    quote: "I've traveled the world for tattoos, and this is by far the best experience I've ever had. Pure artistry.",
    author: "James Morrison",
    role: "Musician",
    image: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg",
  },
  {
    id: 4,
    quote: "A true artist who understands the significance of permanent art on skin. My tattoo tells my story perfectly.",
    author: "Elena Rodriguez",
    role: "Photographer",
    image: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg",
  },
  {
    id: 5,
    quote: "Professional, clean, and incredibly talented. The studio atmosphere is perfect for creating meaningful art.",
    author: "Alexander Thompson",
    role: "Architect",
    image: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg",
  },
];

function TestimonialCard({
  testimonial,
}: {
  testimonial: typeof testimonials[0];
}) {
  return (
    <div className="flex-shrink-0 w-[400px] md:w-[500px] px-2">
      <div className="h-full p-8 glass rounded-sm border-gradient group hover:bg-white/5 transition-colors duration-500">
        {/* Quote */}
        <p className="text-lg md:text-xl text-white/80 font-light leading-relaxed mb-8 italic">
          &ldquo;{testimonial.quote}&rdquo;
        </p>

        {/* Author */}
        <div className="flex items-center gap-4">
          <div className="relative w-12 h-12 rounded-full overflow-hidden grayscale">
            <img
              src={testimonial.image}
              alt={testimonial.author}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <div className="font-editorial text-white">
              {testimonial.author}
            </div>
            <div className="text-xs text-white/40 uppercase tracking-wider">
              {testimonial.role}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TestimonialsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const isInView = useInView(containerRef, { once: false });

  useEffect(() => {
    if (!scrollRef.current || isPaused) return;

    let animationId: number;
    let startTime: number;
    const scrollSpeed = 0.5; // pixels per frame

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;

      if (scrollRef.current) {
        const maxScroll = scrollRef.current.scrollWidth - scrollRef.current.clientWidth;
        const currentScroll = scrollRef.current.scrollLeft;
        const nextScroll = (currentScroll + scrollSpeed) % (maxScroll + 100);

        scrollRef.current.scrollLeft = nextScroll;
      }

      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationId);
  }, [isPaused]);

  // Duplicate testimonials for infinite effect
  const allTestimonials = [...testimonials, ...testimonials, ...testimonials];

  return (
    <section
      id="testimonials"
      className="relative py-32 md:py-48 overflow-hidden"
    >
      {/* Header */}
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="text-xs uppercase tracking-[0.3em] text-white/40">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-display mt-4">
            CLIENT <span className="text-gradient">STORIES</span>
          </h2>
        </motion.div>
      </div>

      {/* Infinite scroll carousel */}
      <div
        ref={containerRef}
        className="relative"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Fade masks */}
        <div className="absolute left-0 top-0 bottom-0 w-32 md:w-64 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 md:w-64 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

        {/* Scroll container */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-hidden scrollbar-hide py-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {allTestimonials.map((testimonial, index) => (
            <TestimonialCard
              key={`${testimonial.id}-${index}`}
              testimonial={testimonial}
            />
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="container mx-auto px-4 mt-16">
        <motion.div
          className="flex flex-wrap justify-center gap-12 md:gap-24"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-display text-gradient-gold">4.9</div>
            <div className="text-xs uppercase tracking-wider text-white/40 mt-2">Rating</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-display text-gradient-gold">850+</div>
            <div className="text-xs uppercase tracking-wider text-white/40 mt-2">Reviews</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-display text-gradient-gold">100%</div>
            <div className="text-xs uppercase tracking-wider text-white/40 mt-2">Satisfaction</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
