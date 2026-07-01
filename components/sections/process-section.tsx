"use client";

import { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { Compass, Pencil, Zap, Check, PenTool } from 'lucide-react';

const processSteps = [
  {
    number: '01',
    icon: Compass,
    title: 'Consultation',
    description: 'We begin with a detailed consultation to understand your vision, style preferences, and the story you want to tell through your tattoo.',
  },
  {
    number: '02',
    icon: Pencil,
    title: 'Design Phase',
    description: 'Based on our conversation, I create a custom design that captures your vision. We refine it together until it&apos;s perfect.',
  },
  {
    number: '03',
    icon: Zap,
    title: 'The Session',
    description: 'On the day, I prepare everything with meticulous care. The tattooing process is performed with precision and artistry.',
  },
  {
    number: '04',
    icon: Check,
    title: 'Aftercare',
    description: 'I provide detailed aftercare instructions and follow-up to ensure your tattoo heals beautifully and lasts a lifetime.',
  },
];

function ProcessStep({
  step,
  index,
}: {
  step: typeof processSteps[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      className="relative"
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      viewport={{ once: true, margin: '-50px' }}
    >
      {/* Connecting line */}
      {index < processSteps.length - 1 && (
        <div className="absolute top-24 left-6 w-[1px] h-[calc(100%+2rem)] bg-gradient-to-b from-white/30 to-transparent" />
      )}

      <div className="flex gap-8">
        {/* Number & Icon */}
        <div className="relative flex-shrink-0">
          <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center bg-black">
            <step.icon className="w-5 h-5 text-white/80" />
          </div>
          <span className="absolute -top-3 -right-3 text-xs font-display text-white/30">
            {step.number}
          </span>
        </div>

        {/* Content */}
        <div className="pb-12">
          <h3 className="text-xl md:text-2xl font-editorial mb-3">
            {step.title}
          </h3>
          <p className="text-white/50 leading-relaxed max-w-md">
            {step.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function ProcessSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const progressWidth = useTransform(scrollYProgress, [0.1, 0.9], ['0%', '100%']);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative py-32 md:py-48 overflow-hidden"
    >
      {/* Background progress bar */}
      <div className="absolute left-6 top-32 bottom-32 w-[1px] bg-white/5">
        <motion.div
          className="absolute top-0 left-0 w-full bg-white/30"
          style={{ height: progressWidth }}
        />
      </div>

      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="text-xs uppercase tracking-[0.3em] text-white/40">
            Process
          </span>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-display mt-4">
            THE <span className="text-gradient">JOURNEY</span>
          </h2>
        </motion.div>

        {/* Process steps */}
        <div className="max-w-2xl mx-auto">
          {/* Intro text */}
          <motion.div
            className="mb-16 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <p className="text-lg text-white/60 font-light">
              Every tattoo begins with a conversation and ends with a masterpiece.
            </p>
          </motion.div>

          {/* Steps */}
          <div className="space-y-0">
            {processSteps.map((step, index) => (
              <ProcessStep key={step.number} step={step} index={index} />
            ))}
          </div>
        </div>
      </div>

      {/* Decorative element */}
      <motion.div
        className="absolute right-0 top-1/2 -translate-y-1/2"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.1 }}
        viewport={{ once: true }}
      >
        <PenTool className="w-[400px] h-[400px] text-white/10" />
      </motion.div>
    </section>
  );
}
