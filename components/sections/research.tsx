'use client';

import * as React from 'react';
import { SectionHeading } from '@/components/reveal';
import { cn } from '@/lib/utils';

const researchProjects = [
  {
    status: 'Ongoing' as const,
    affiliation: 'NIT Rourkela · ISRO-Funded',
    period: 'Sep 2025 – Present',
    title: 'Multiphase Flow & Thermohydraulics in Helium Cryogenic Cooling Systems',
    description:
      'Leading numerical investigations into two-phase helium flow, boiling instabilities, and coupled thermal-hydraulic performance in cryogenic cooling circuits for space and superconducting applications.',
    supervisors: 'Prof. Kishore Singh Patel & Prof. B. Kiran Naik',
    tags: ['Helium Systems', 'Multiphase Flow', 'Thermohydraulics', 'ANSYS Fluent', 'Cryogenics'],
  },
  {
    status: 'Completed' as const,
    affiliation: 'NIT Rourkela · Dept. of Space / ISRO',
    period: 'Sep 2023 – Sep 2025',
    title: 'CFD Simulation & Thermal Analysis of Cryogenic Heat Exchangers',
    description:
      'Conducted high-fidelity finite-volume CFD simulations and parametric thermal optimization of compact cryogenic heat exchangers under an ISRO-sponsored research project for space propulsion.',
    supervisors: 'Prof. Kishore Singh Patel & Prof. B. Kiran Naik',
    tags: ['Cryogenic Heat Exchangers', 'CFD', 'Heat Transfer', 'Space Propulsion'],
  },
  {
    status: 'Completed' as const,
    affiliation: 'OUTR · M.Tech Thesis',
    period: '2021 – 2023',
    title: 'Heat Transfer Analysis of Wavy-Fin Heat Sinks Under Natural & Forced Convection',
    description:
      'Investigated thermal performance enhancement and pressure-drop trade-offs in wavy-fin heat sink geometries across natural, mixed, and forced convection regimes using numerical modeling.',
    supervisors: 'Prof. B. Kiran Naik',
    tags: ['Wavy-Fin Heat Sinks', 'Mixed Convection', 'Thermal Optimization', 'CFD'],
  },
];

export function Research() {
  return (
    <section id="research">
      <SectionHeading
        eyebrow="Current Research"
        title="Research Projects & Investigations"
        subtitle="Sponsored projects and doctoral investigations in cryogenic engineering and computational thermal-fluid sciences."
      />

      <div className="space-y-4">
        {researchProjects.map((proj) => (
          <article
            key={proj.title}
            className="rounded-2xl bg-black/25 border border-border/70 p-5 sm:p-6 hover:border-primary/40 transition-all"
          >
            <div className="grid sm:grid-cols-[175px_1fr] gap-4 sm:gap-7 items-start">
              {/* Left: Status pill + affiliation + period */}
              <div className="flex sm:flex-col items-center sm:items-start justify-between gap-2">
                <span
                  className={cn(
                    'inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full border',
                    proj.status === 'Ongoing'
                      ? 'bg-mint/10 text-mint border-mint/30'
                      : 'bg-primary/10 text-primary border-primary/30'
                  )}
                >
                  <span
                    className={cn(
                      'h-1.5 w-1.5 rounded-full',
                      proj.status === 'Ongoing' ? 'bg-mint animate-pulse' : 'bg-primary'
                    )}
                  />
                  {proj.status}
                </span>
                <div className="text-right sm:text-left">
                  <p className="text-xs font-medium text-foreground/80">{proj.affiliation}</p>
                  <p className="text-xs text-muted-foreground tabular-nums mt-0.5">{proj.period}</p>
                </div>
              </div>

              {/* Right: Title, description, supervisors, tags */}
              <div>
                <h3 className="font-display text-lg sm:text-xl font-normal text-foreground leading-snug">
                  {proj.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed max-w-[65ch]">
                  {proj.description}
                </p>
                <p className="mt-2.5 text-xs sm:text-[13px] text-warm">
                  <span className="text-muted-foreground">Guided by: </span>
                  {proj.supervisors}
                </p>
                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {proj.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-border/60 text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
