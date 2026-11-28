'use client';

import * as React from 'react';
import { aboutParagraphs, researchInterests, skills } from '@/lib/data';

const quickFacts = [
  { label: 'Now', value: 'Ph.D. Scholar & Project Associate-II · NIT Rourkela' },
  { label: 'Focus', value: 'Cryogenics, Multiphase Flow & Thermohydraulics' },
  { label: 'Supervisors', value: 'Prof. Kishore Singh Patel & Prof. B. Kiran Naik' },
  { label: 'Project', value: 'ISRO-sponsored Cryogenic Heat Exchanger Systems' },
];

export function About() {
  return (
    <section id="bio" className="space-y-10">
      {/* Top 2-column Bio + Facts/Skills */}
      <div className="grid lg:grid-cols-[1.55fr_1fr] gap-8 lg:gap-12 items-start">
        {/* Left: Editorial Bio Narrative */}
        <div className="space-y-4">
          <h2 className="font-display text-2xl sm:text-3xl font-normal text-foreground leading-snug tracking-tight">
            Extreme cold. Complex flow.{' '}
            <em className="italic text-primary">
              Simulating thermal physics at cryogenic frontiers.
            </em>
          </h2>

          <div className="space-y-4 pt-1">
            {aboutParagraphs.map((paragraph, i) => (
              <p
                key={i}
                className="text-[15px] sm:text-[15.5px] text-foreground/85 leading-[1.72] text-pretty"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* Right: Quick Facts + Skills */}
        <div className="space-y-5">
          {/* Quick Facts Card */}
          <div className="rounded-xl bg-black/25 border border-border/70 divide-y divide-border/50 overflow-hidden">
            {quickFacts.map((fact) => (
              <div key={fact.label} className="px-4 py-3 flex flex-col gap-0.5">
                <dt className="text-[11px] uppercase tracking-[0.14em] text-warm font-semibold">
                  {fact.label}
                </dt>
                <dd className="text-sm text-foreground/90 leading-snug">
                  {fact.value}
                </dd>
              </div>
            ))}
          </div>

          {/* Skills grouped pills */}
          <div className="rounded-xl bg-black/20 border border-border/60 p-4 space-y-3.5">
            <p className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground font-semibold">
              Technical Toolkit
            </p>
            {skills.map((group) => (
              <div key={group.category} className="space-y-1.5">
                <p className="text-xs text-muted-foreground font-medium">
                  {group.category}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item.name}
                      className="text-xs px-2.5 py-1 rounded-md bg-white/[0.04] border border-border/60 text-foreground/85"
                    >
                      {item.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom: Research Interests */}
      <div className="pt-4 border-t border-border/50">
        <h3 className="font-display text-xl sm:text-2xl font-normal text-foreground mb-5">
          Research interests
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {researchInterests.map((item) => (
            <div
              key={item.title}
              className="rounded-xl bg-black/20 border border-border/60 p-4 hover:border-primary/40 hover:bg-white/[0.04] transition-all group"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="h-9 w-9 rounded-lg bg-primary/10 border border-primary/20 grid place-items-center shrink-0 group-hover:bg-primary/15 transition-colors">
                  <item.icon className="h-4 w-4 text-primary" />
                </div>
                <h4 className="font-semibold text-sm text-foreground">
                  {item.title}
                </h4>
              </div>
              <p className="text-xs sm:text-[13px] text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
