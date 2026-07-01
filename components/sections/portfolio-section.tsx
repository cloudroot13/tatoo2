"use client";

import { useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import Image from 'next/image';
import TiltCard from '@/components/ui/tilt-card';

const portfolioItems = [
  {
    id: 1,
    image: 'https://images.pexels.com/photos/7041034/pexels-photo-7041034.jpeg',
    title: 'Geometric Sleeve',
    category: 'Japanese',
    year: '2024',
  },
  {
    id: 2,
    image: 'https://images.pexels.com/photos/7055098/pexels-photo-7055098.jpeg',
    title: 'Dragon Back Piece',
    category: 'Traditional',
    year: '2024',
  },
  {
    id: 3,
    image: 'https://images.pexels.com/photos/6249402/pexels-photo-6249402.jpeg',
    title: 'Fine Line Botanical',
    category: 'Minimalist',
    year: '2023',
  },
  {
    id: 4,
    image: 'https://images.pexels.com/photos/7055092/pexels-photo-7055092.jpeg',
    title: 'Mandala Chest',
    category: 'Mandala',
    year: '2023',
  },
  {
    id: 5,
    image: 'https://images.pexels.com/photos/7055109/pexels-photo-7055109.jpeg',
    title: 'Blackwork Arm',
    category: 'Blackwork',
    year: '2024',
  },
  {
    id: 6,
    image: 'https://images.pexels.com/photos/7055110/pexels-photo-7055110.jpeg',
    title: 'Portrait Realism',
    category: 'Realism',
    year: '2023',
  },
];

export default function PortfolioSection() {
  const [selectedItem, setSelectedItem] = useState<typeof portfolioItems[0] | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="relative py-32 md:py-48 bg-[#050505]"
    >
      <div className="container mx-auto px-4">
        {/* Section header */}
        <motion.div
          className="text-center mb-16 md:mb-24"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="text-xs uppercase tracking-[0.3em] text-white/40">
            Portfolio
          </span>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-display mt-4">
            SELECTED <span className="text-gradient">WORKS</span>
          </h2>
        </motion.div>

        {/* Gallery grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {portfolioItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true, margin: '-50px' }}
              className="cursor-hover group"
            >
              <TiltCard className="relative aspect-[4/5] overflow-hidden rounded-sm">
                <div
                  className="relative w-full h-full overflow-hidden"
                  onClick={() => setSelectedItem(item)}
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      whileHover={{ scale: 1, opacity: 1 }}
                      className="text-center"
                    >
                      <span className="text-xs uppercase tracking-[0.3em] text-white/60">View</span>
                    </motion.div>
                  </div>

                  {/* Caption */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <span className="text-xs uppercase tracking-wider text-white/40">
                      {item.category}
                    </span>
                    <h3 className="text-xl font-editorial mt-1">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[999] flex items-center justify-center p-4 bg-black/95"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 20 }}
              className="relative max-w-5xl w-full aspect-[4/3] rounded-sm overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={selectedItem.image}
                alt={selectedItem.title}
                fill
                className="object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 p- bg-gradient-to-t from-black/80 to-transparent">
                <div className="p-8">
                  <span className="text-xs uppercase tracking-wider text-white/40">
                    {selectedItem.category} · {selectedItem.year}
                  </span>
                  <h3 className="text-3xl font-editorial mt-2">
                    {selectedItem.title}
                  </h3>
                </div>
              </div>

              {/* Close button */}
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Background accent */}
      <div className="absolute top-1/2 left-0 w-1/3 h-1/3 bg-gradient-radial from-white/5 to-transparent pointer-events-none blur-3xl" />
    </section>
  );
}
