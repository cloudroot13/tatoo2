"use client";

import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'How do I book an appointment?',
    answer: 'You can book through our contact form, Instagram DM, or WhatsApp. We require a non-refundable deposit to secure your session date. The deposit goes toward your final tattoo price.',
  },
  {
    question: 'How much will my tattoo cost?',
    answer: 'Pricing varies based on size, complexity, placement, and style. We offer free consultations where we can provide an accurate quote. Custom work is priced per piece or hourly depending on the project.',
  },
  {
    question: 'Does getting a tattoo hurt?',
    answer: 'Pain levels vary by person and placement. Areas over bone or nerve endings tend to be more sensitive. We use techniques to minimize discomfort and take breaks as needed. Most clients find the experience manageable.',
  },
  {
    question: 'How long does a session take?',
    answer: 'Sessions typically range from 2-8 hours depending on the work. We schedule breaks for larger pieces. Complex designs may require multiple sessions for the best results.',
  },
  {
    question: 'What should I do to prepare?',
    answer: 'Get a good night\'s sleep, stay hydrated, and eat a substantial meal before your appointment. Avoid alcohol for 24 hours prior. Wear comfortable clothing that allows easy access to the tattoo area.',
  },
  {
    question: 'How do I care for my new tattoo?',
    answer: 'We provide detailed aftercare instructions. Generally, keep it clean, apply recommended ointment, avoid direct sunlight, and don\'t pick at healing skin. Full healing takes 2-4 weeks.',
  },
];

function FAQItem({
  faq,
  isOpen,
  toggle,
}: {
  faq: typeof faqs[0];
  isOpen: boolean;
  toggle: () => void;
}) {
  return (
    <div className="border-b border-white/10 last:border-none">
      <button
        onClick={toggle}
        className="w-full py-6 flex items-center justify-between text-left group"
      >
        <span className="text-lg md:text-xl font-light text-white/80 group-hover:text-white transition-colors pr-8">
          {faq.question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className={`flex-shrink-0 w-10 h-10 rounded-full border border-white/20 flex items-center justify-center transition-colors ${
            isOpen ? 'bg-white text-black' : 'group-hover:bg-white/10'
          }`}
        >
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="overflow-hidden"
          >
            <p className="pb-6 pr-12 text-white/50 leading-relaxed">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  return (
    <section
      id="faq"
      ref={sectionRef}
      className="relative py-32 md:py-48 bg-[#030303]"
    >
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="text-xs uppercase tracking-[0.3em] text-white/40">
            FAQ
          </span>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-display mt-4">
            COMMON <span className="text-gradient">QUESTIONS</span>
          </h2>
        </motion.div>

        {/* FAQ list */}
        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              faq={faq}
              isOpen={openIndex === index}
              toggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>

        {/* Contact CTA */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <p className="text-white/50 mb-4">
            Still have questions?
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-sm uppercase tracking-wider text-white/70 hover:text-white transition-colors"
          >
            <span>Get in touch</span>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
