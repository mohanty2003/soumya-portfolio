'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';
import { Reveal, SectionHeading } from '@/components/reveal';
import { Card } from '@/components/ui/card';
import { mcpPexels } from '@/lib/gallery-data';

export function Gallery() {
  const [active, setActive] = React.useState<number | null>(null);

  return (
    <section id="gallery" className="relative py-24 sm:py-32 bg-secondary/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Gallery"
          title="Research in Focus"
          subtitle="A visual tour of laboratory work, CFD simulations, and conference participation."
        />

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 [column-fill:_balance]">
          {mcpPexels.map((img, i) => (
            <Reveal key={i} delay={(i % 3) * 0.06} className="mb-4 break-inside-avoid">
              <button
                onClick={() => setActive(i)}
                className="group relative block w-full overflow-hidden rounded-2xl"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-card">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img.url}
                    alt={img.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-left translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                    <p className="text-white text-sm font-medium">{img.alt}</p>
                  </div>
                  <div className="absolute top-3 right-3 h-8 w-8 rounded-full bg-white/20 backdrop-blur grid place-items-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="h-4 w-4 text-white" />
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md grid place-items-center p-6"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-3xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActive(null)}
                className="absolute -top-12 right-0 h-10 w-10 rounded-full bg-white/10 hover:bg-white/20 grid place-items-center text-white transition-colors"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={mcpPexels[active].url}
                alt={mcpPexels[active].alt}
                className="w-full rounded-2xl object-cover max-h-[80vh]"
              />
              <p className="text-white/90 text-center mt-4 text-sm">{mcpPexels[active].alt}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
