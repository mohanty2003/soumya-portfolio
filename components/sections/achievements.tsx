'use client';

import { Award, Trophy, Plane, Star } from 'lucide-react';
import { Reveal, SectionHeading, StaggerGroup, StaggerItem } from '@/components/reveal';
import { Card } from '@/components/ui/card';
import { achievements } from '@/lib/data';

const icons = [Award, Trophy, Plane, Star];

export function Achievements() {
  return (
    <section id="achievements" className="relative py-24 sm:py-32 bg-secondary/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Achievements"
          title="Recognition & Awards"
          subtitle="Selected honors and research milestones from the academic community."
        />

        <StaggerGroup className="grid sm:grid-cols-2 gap-5">
          {achievements.map((a, i) => {
            const Icon = icons[i % icons.length];
            return (
              <StaggerItem key={a.title}>
                <Card className="group glass-card rounded-2xl p-6 h-full hover:border-primary/30 transition-all hover:-translate-y-1 hover:shadow-xl">
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 shrink-0 rounded-xl bg-gradient-to-br from-primary/15 to-primary/5 grid place-items-center group-hover:scale-110 transition-transform">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="font-display font-semibold text-base leading-snug">{a.title}</h3>
                        <span className="text-xs font-medium text-primary whitespace-nowrap rounded-full bg-primary/10 px-2.5 py-1">
                          {a.year}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed text-pretty">{a.description}</p>
                    </div>
                  </div>
                </Card>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
