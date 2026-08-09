'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import * as React from 'react';
import { GraduationCap, BookOpen, Award } from 'lucide-react';
import { Reveal, SectionHeading } from '@/components/reveal';
import { Card } from '@/components/ui/card';
import { education } from '@/lib/data';

export function Education() {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start center', 'end center'],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section id="education" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Education"
          title="Academic Timeline"
          subtitle="A progression through mechanical and thermal engineering toward cryogenic research."
        />

        <div ref={ref} className="relative max-w-3xl mx-auto">
          {/* Track */}
          <div className="absolute left-4 sm:left-1/2 top-0 -translate-x-1/2 w-px h-full bg-border" />
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-primary to-primary/30"
          />

          <div className="space-y-10">
            {education.map((edu, i) => {
              const isLeft = i % 2 === 0;
              return (
                <Reveal key={edu.degree} delay={i * 0.05}>
                  <div className={`relative flex ${isLeft ? 'sm:justify-start' : 'sm:justify-end'} pl-12 sm:pl-0`}>
                    {/* Node */}
                    <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 top-2 z-10">
                      <div className="h-8 w-8 rounded-full bg-card border-2 border-primary grid place-items-center shadow-md">
                        <GraduationCap className="h-4 w-4 text-primary" />
                      </div>
                    </div>

                    <Card className={`glass-card rounded-2xl p-5 sm:p-6 w-full sm:max-w-[calc(50%-2.5rem)] hover:border-primary/30 transition-colors`}>
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div>
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary mb-1.5">
                            <Award className="h-3.5 w-3.5" />
                            {edu.degree}
                          </span>
                          <h3 className="font-display font-semibold text-lg leading-tight">{edu.field}</h3>
                          <p className="text-sm text-muted-foreground mt-0.5">{edu.institution}</p>
                        </div>
                        <span className="text-xs font-medium text-muted-foreground whitespace-nowrap rounded-full bg-secondary px-2.5 py-1">
                          {edu.period}
                        </span>
                      </div>

                      {edu.detail && (
                        <div className="mt-3 flex items-center gap-2 text-sm">
                          <span className="text-muted-foreground">{edu.detail.label}:</span>
                          <span className="font-semibold text-primary">{edu.detail.value}</span>
                        </div>
                      )}

                      {edu.thesis && (
                        <div className="mt-3 rounded-lg bg-secondary/60 p-3">
                          <p className="text-xs font-medium text-muted-foreground mb-1 flex items-center gap-1.5">
                            <BookOpen className="h-3.5 w-3.5" />
                            Thesis
                          </p>
                          <p className="text-sm text-foreground/90 italic">{edu.thesis}</p>
                        </div>
                      )}

                      {edu.research && (
                        <div className="mt-3">
                          <p className="text-xs font-medium text-muted-foreground mb-2">Research Areas</p>
                          <div className="flex flex-wrap gap-1.5">
                            {edu.research.map((r) => (
                              <span key={r} className="rounded-full bg-primary/10 text-primary text-xs px-2.5 py-1 font-medium">
                                {r}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {edu.supervisors && (
                        <div className="mt-3 pt-3 border-t border-border/50">
                          <p className="text-xs font-medium text-muted-foreground mb-1.5">Supervisors</p>
                          {edu.supervisors.map((s) => (
                            <p key={s} className="text-sm text-foreground/90">{s}</p>
                          ))}
                        </div>
                      )}
                    </Card>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
