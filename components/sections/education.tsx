'use client';

import * as React from 'react';
import { GraduationCap, Award, Briefcase } from 'lucide-react';
import { SectionHeading } from '@/components/reveal';
import { education, experience, achievements } from '@/lib/data';

export function Education() {
  return (
    <section id="academics" className="space-y-10">
      <div>
        <SectionHeading
          eyebrow="Academics"
          title="Academic Journey"
          subtitle="Progression through mechanical and thermal engineering toward doctoral research in cryogenics."
        />

        {/* 3-stage Education Progression */}
        <div className="grid md:grid-cols-3 gap-4">
          {education.map((edu, i) => (
            <div
              key={edu.degree}
              className="rounded-2xl bg-black/25 border border-border/70 p-5 flex flex-col justify-between hover:border-primary/40 transition-all relative overflow-hidden"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary bg-primary/10 border border-primary/25 px-2.5 py-0.5 rounded-full">
                    <GraduationCap className="h-3.5 w-3.5" />
                    {edu.degree}
                  </span>
                  <span className="text-xs text-warm font-medium tabular-nums">
                    {edu.period}
                  </span>
                </div>

                <h3 className="font-display text-lg text-foreground leading-snug">
                  {edu.field}
                </h3>
                <p className="text-xs text-muted-foreground mt-1">
                  {edu.institution}
                </p>

                {edu.detail && (
                  <p className="text-xs mt-3 text-muted-foreground">
                    {edu.detail.label}:{' '}
                    <span className="text-mint font-semibold">{edu.detail.value}</span>
                  </p>
                )}

                {edu.thesis && (
                  <p className="mt-3 text-xs text-muted-foreground leading-relaxed border-l-2 border-primary/30 pl-2.5 italic">
                    “{edu.thesis}”
                  </p>
                )}

                {edu.supervisors && (
                  <div className="mt-3 pt-2.5 border-t border-border/50">
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground/70 font-semibold">
                      Supervisors
                    </p>
                    <p className="text-xs text-foreground/85 mt-0.5">
                      {edu.supervisors.join(' · ')}
                    </p>
                  </div>
                )}
              </div>

              {edu.research && (
                <div className="mt-3.5 flex flex-wrap gap-1">
                  {edu.research.map((r) => (
                    <span
                      key={r}
                      className="text-[10px] px-2 py-0.5 rounded bg-white/[0.04] border border-border/60 text-muted-foreground"
                    >
                      {r}
                    </span>
                  ))}
                </div>
              )}

              {/* Subtle step indicator */}
              <div className="mt-4 pt-2 border-t border-border/40 flex items-center justify-between text-[10px] text-muted-foreground/60">
                <span>Step 0{i + 1}</span>
                {i === education.length - 1 && (
                  <span className="text-mint font-medium">In Progress</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom 2-column: Awards & Experience */}
      <div className="grid md:grid-cols-2 gap-5 pt-2">
        {/* Awards & Fellowships */}
        <div className="rounded-2xl bg-black/25 border border-border/70 p-5 sm:p-6">
          <div className="flex items-center gap-2.5 mb-5">
            <div className="h-8 w-8 rounded-lg bg-warm/10 border border-warm/25 grid place-items-center">
              <Award className="h-4 w-4 text-warm" />
            </div>
            <h3 className="font-display text-xl text-foreground">
              Awards &amp; recognition
            </h3>
          </div>

          <ul className="divide-y divide-border/50">
            {achievements.map((a) => (
              <li key={a.title} className="py-3.5 first:pt-0 last:pb-0 flex gap-4 items-start">
                <span className="w-16 shrink-0 text-xs font-semibold text-warm tabular-nums pt-0.5">
                  {a.year.toString().includes('–')
                    ? a.year.toString().split('–')[0].trim() + '–'
                    : a.year}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground leading-snug">
                    {a.title}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    {a.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Experience & Research Positions */}
        <div className="rounded-2xl bg-black/25 border border-border/70 p-5 sm:p-6">
          <div className="flex items-center gap-2.5 mb-5">
            <div className="h-8 w-8 rounded-lg bg-mint/10 border border-mint/25 grid place-items-center">
              <Briefcase className="h-4 w-4 text-mint" />
            </div>
            <h3 className="font-display text-xl text-foreground">
              Experience &amp; positions
            </h3>
          </div>

          <ul className="divide-y divide-border/50">
            {experience.map((exp) => (
              <li key={exp.role} className="py-3.5 first:pt-0 last:pb-0 flex gap-4 items-start">
                <span className="w-20 shrink-0 text-xs font-semibold text-mint tabular-nums pt-0.5">
                  {exp.period.split(' ')[1] || exp.period}–{exp.end === 'Present' ? 'Now' : exp.end.split(' ')[1] || exp.end}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground leading-snug">
                    {exp.role}
                  </p>
                  <p className="text-xs text-primary/90 mt-0.5">{exp.organization}</p>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
