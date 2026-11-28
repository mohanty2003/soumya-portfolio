'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { SectionHeading } from '@/components/reveal';
import { mcpPexels } from '@/lib/gallery-data';

export function Gallery() {
  const [active, setActive] = React.useState<number | null>(null);

  return (
    <section id="gallery">
      <SectionHeading
        eyebrow="Gallery"
        title="Research in Focus"
        subtitle="Laboratory experiments, CFD visualizations, and conference participation."
      />

      {/* 3-column responsive grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
        {mcpPexels.map((img, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className="group relative block w-full overflow-hidden rounded-xl border border-border/70 hover:border-primary/50 transition-all bg-black/30"
          >
            <div className="aspect-[4/3] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img.url}
                alt={img.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
              <p className="text-white text-xs font-medium text-left leading-tight">
                {img.alt}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-md grid place-items-center p-6"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              className="relative max-w-3xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActive(null)}
                className="absolute -top-11 right-0 h-9 w-9 rounded-full bg-white/10 hover:bg-white/20 grid place-items-center text-white transition-colors"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={mcpPexels[active].url}
                alt={mcpPexels[active].alt}
                className="w-full rounded-xl object-cover max-h-[80vh] border border-white/10"
              />
              <p className="text-white/85 text-center mt-3 text-sm">
                {mcpPexels[active].alt}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
