"use client";

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Sparkles, Palette, Scissors, Shield, Heart, Clock } from 'lucide-react';

const services = [
  {
    icon: Sparkles,
    title: 'Custom Design',
    description: 'Unique, personalized tattoos crafted from your ideas and vision.',
    price: 'From $200',
  },
  {
    icon: Palette,
    title: 'Color Work',
    description: 'Vibrant color tattoos with premium quality pigments.',
    price: 'From $250/hr',
  },
  {
    icon: Scissors,
    title: 'Fine Line',
    description: 'Delicate, precise single-needle work for intricate designs.',
    price: 'From $150/hr',
  },
  {
    icon: Shield,
    title: 'Cover Ups',
    description: 'Transform old tattoos into new masterpieces.',
    price: 'From $300',
  },
  {
    icon: Heart,
    title: 'Memorial',
    description: 'Meaningful pieces that honor loved ones and memories.',
    price: 'From $200',
  },
  {
    icon: Clock,
    title: 'Touch Up',
    description: 'Keep your tattoos looking fresh and vibrant forever.',
    price: 'From $50',
  },
];

function ServiceCard({
  service,
  index,
}: {
  service: typeof services[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group"
    >
      <div className="relative h-full p-8 rounded-sm glass border-gradient overflow-hidden transition-all duration-500 group-hover:bg-white/5 group-hover:border-white/20 group-hover:translate-y-[-4px]">
        {/* Glow effect */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-white/5" />
        </div>

        {/* Content */}
        <div className="relative z-10">
          {/* Icon */}
          <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-6 group-hover:bg-white/10 transition-colors duration-500">
            <service.icon className="w-5 h-5 text-white/70 group-hover:text-white transition-colors duration-300" />
          </div>

          {/* Title */}
          <h3 className="text-xl font-editorial mb-3 group-hover:text-gradient transition-all duration-300">
            {service.title}
          </h3>

          {/* Description */}
          <p className="text-white/50 text-sm leading-relaxed mb-6">
            {service.description}
          </p>

          {/* Price */}
          <div className="flex items-center justify-between">
            <span className="text-sm text-white/30 uppercase tracking-wider">
              {service.price}
            </span>
            <motion.div
              className="text-xs text-white/40 group-hover:text-white/70 flex items-center gap-2 transition-colors"
              whileHover={{ x: 5 }}
            >
              Learn more
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </motion.div>
          </div>
        </div>

        {/* Corner accent */}
        <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
    </motion.div>
  );
}

export default function ServicesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative py-32 md:py-48 bg-[#030303]"
    >
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          className="text-center mb-16 md:mb-24"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="text-xs uppercase tracking-[0.3em] text-white/40">
            Services
          </span>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-display mt-4">
            WHAT I <span className="text-gradient">OFFER</span>
          </h2>
        </motion.div>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <p className="text-white/50 mb-6">
            Have a unique idea in mind?
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-3 text-sm uppercase tracking-wider text-white/70 hover:text-white transition-colors group"
          >
            <span>Get a custom quote</span>
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </div>

      {/* Background accents */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-radial from-white/[0.02] to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-gradient-radial from-white/[0.02] to-transparent pointer-events-none" />
    </section>
  );
}
