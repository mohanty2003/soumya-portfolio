'use client';

import { Reveal, SectionHeading } from '@/components/reveal';
import { achievements } from '@/lib/data';

export function Achievements() {
  return (
    <section id="achievements" className="py-16 sm:py-20 section-alt">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Achievements"
          title="Recognition & Awards"
          subtitle="Selected honors and research milestones from the academic and scientific community."
        />

        <div className="space-y-4">
          {achievements.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.06}>
              <div className="flex gap-4 bg-white border border-border rounded-lg p-5 hover:border-primary/40 hover:shadow-sm transition-all">
                {/* Year badge */}
                <div className="shrink-0 pt-0.5">
                  <span className="text-xs font-bold text-white bg-primary rounded px-2 py-1 block text-center leading-tight">
                    {a.year.toString().includes('–')
                      ? a.year.toString().split('–')[0]
                      : a.year}
                  </span>
                </div>

                {/* Content */}
                <div>
                  <h3 className="font-semibold text-foreground text-[14px] sm:text-[15px] leading-snug">
                    {a.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                    {a.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
