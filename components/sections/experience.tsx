'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import * as React from 'react';
import { Briefcase } from 'lucide-react';
import { Reveal, SectionHeading } from '@/components/reveal';
import { Card } from '@/components/ui/card';
import { experience } from '@/lib/data';

export function Experience() {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start center', 'end center'],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section id="experience" className="relative py-24 sm:py-32 bg-secondary/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Experience"
          title="Research Positions"
          subtitle="Contributing to ISRO-funded cryogenic system development at NIT Rourkela."
        />

        <div ref={ref} className="relative max-w-2xl mx-auto">
          <div className="absolute left-4 top-0 w-px h-full bg-border" />
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-4 top-0 w-px bg-gradient-to-b from-primary to-primary/30"
          />

          <div className="space-y-8">
            {experience.map((exp, i) => (
              <Reveal key={exp.role} delay={i * 0.08}>
                <div className="relative pl-14">
                  <div className="absolute left-4 -translate-x-1/2 top-2 z-10">
                    <div className="h-8 w-8 rounded-full bg-card border-2 border-primary grid place-items-center shadow-md">
                      <Briefcase className="h-4 w-4 text-primary" />
                    </div>
                  </div>

                  <Card className="glass-card rounded-2xl p-5 hover:border-primary/30 transition-colors">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                      <h3 className="font-display font-semibold text-lg">{exp.role}</h3>
                      <span className="text-xs font-medium text-muted-foreground rounded-full bg-secondary px-2.5 py-1">
                        {exp.period} — {exp.end}
                      </span>
                    </div>
                    <p className="text-sm text-primary font-medium mb-2">{exp.organization}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{exp.description}</p>
                  </Card>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
