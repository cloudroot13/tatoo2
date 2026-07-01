"use client";

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Instagram, Mail, Phone, MapPin } from 'lucide-react';
import MagneticButton from '@/components/ui/magnetic-button';

const contactInfo = [
  {
    icon: Instagram,
    label: 'Instagram',
    value: '@inkartistry',
    href: 'https://instagram.com',
  },
  {
    icon: Phone,
    label: 'WhatsApp',
    value: '+1 (555) 123-4567',
    href: 'https://wa.me/15551234567',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'hello@inkartistry.com',
    href: 'mailto:hello@inkartistry.com',
  },
  {
    icon: MapPin,
    label: 'Studio',
    value: 'Los Angeles, CA',
    href: '#',
  },
];

export default function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-32 md:py-48 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-white/[0.02] rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative">
        {/* Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="text-xs uppercase tracking-[0.3em] text-white/40">
            Contact
          </span>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-display mt-4">
            LET&apos;S <span className="text-gradient">CONNECT</span>
          </h2>
          <p className="mt-6 text-white/50 max-w-md mx-auto">
            Ready to start your tattoo journey? Reach out and let&apos;s create something extraordinary together.
          </p>
        </motion.div>

        {/* Contact grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {contactInfo.map((item, index) => (
            <a
              key={item.label}
              href={item.href}
              target={item.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="group"
            >
              <motion.div
                className="h-full p-6 glass rounded-sm border-gradient text-center hover:bg-white/5 transition-all duration-300"
                whileHover={{ y: -4 }}
              >
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4 group-hover:bg-white/10 transition-colors">
                  <item.icon className="w-5 h-5 text-white/70" />
                </div>
                <div className="text-xs uppercase tracking-wider text-white/40 mb-2">
                  {item.label}
                </div>
                <div className="text-white/80 group-hover:text-white transition-colors">
                  {item.value}
                </div>
              </motion.div>
            </a>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <MagneticButton className="btn-premium btn-filled text-lg px-12 py-6">
            Book Your Session
          </MagneticButton>
        </motion.div>

        {/* Decorative quote */}
        <motion.div
          className="mt-24 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <blockquote className="text-2xl md:text-3xl font-editorial italic text-white/30">
            &ldquo;Every tattoo is a permanent reminder of a temporary feeling.&rdquo;
          </blockquote>
        </motion.div>
      </div>
    </section>
  );
}
