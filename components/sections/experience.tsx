'use client';

import * as React from 'react';
import { Briefcase } from 'lucide-react';
import { Reveal, SectionHeading } from '@/components/reveal';
import { experience } from '@/lib/data';

export function Experience() {
  return (
    <section id="experience" className="py-16 sm:py-20 section-alt">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Experience"
          title="Research Positions"
          subtitle="Contributing to ISRO-funded cryogenic system development at NIT Rourkela."
        />

        <div className="relative pl-6 border-l-2 border-border space-y-7">
          {experience.map((exp, i) => (
            <Reveal key={exp.role} delay={i * 0.08}>
              <div className="relative">
                {/* Timeline dot */}
                <div className="absolute -left-[2.15rem] top-1.5 h-7 w-7 rounded-full bg-white border-2 border-primary grid place-items-center shadow-sm">
                  <Briefcase className="h-3.5 w-3.5 text-primary" />
                </div>

                <div className="bg-white border border-border rounded-lg p-5 hover:border-primary/40 hover:shadow-sm transition-all">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                    <div>
                      <h3 className="font-semibold text-foreground text-[15px]">{exp.role}</h3>
                      <p className="text-sm font-medium text-primary mt-0.5">{exp.organization}</p>
                    </div>
                    <span className="text-xs font-medium text-muted-foreground bg-secondary border border-border rounded px-2.5 py-1 whitespace-nowrap">
                      {exp.period} — {exp.end}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{exp.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
