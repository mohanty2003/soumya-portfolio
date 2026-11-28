'use client';

import * as React from 'react';
import { Award } from 'lucide-react';
import { SectionHeading } from '@/components/reveal';
import { workshops } from '@/lib/data';

export function Workshops() {
  return (
    <section id="workshops">
      <SectionHeading
        eyebrow="Workshops & FDPs"
        title="Training & Certifications"
        subtitle="Specialized workshops, technical training programs, and faculty development courses attended."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-4">
        {workshops.map((w) => (
          <div
            key={w.title}
            className="relative overflow-hidden rounded-2xl bg-black/25 border border-border/70 p-5 sm:p-6 hover:border-primary/40 transition-all group"
            style={{
              backgroundImage:
                'radial-gradient(circle at 100% 0%, hsl(215 75% 62% / 0.08), transparent 55%)',
            }}
          >
            {/* Subtle decorative ring in top-right */}
            <div className="pointer-events-none absolute -top-8 -right-8 h-24 w-24 rounded-full border border-primary/10" />

            <div className="flex items-start justify-between gap-4">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary/20 to-mint/20 border border-primary/30 grid place-items-center shrink-0">
                <Award className="h-4 w-4 text-primary" />
              </div>
              <span className="text-xs font-semibold text-warm tabular-nums px-2.5 py-0.5 rounded-full bg-warm/10 border border-warm/25">
                {w.year}
              </span>
            </div>

            <h3 className="font-display text-lg text-foreground mt-4 leading-snug">
              {w.title}
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
              {w.host}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
