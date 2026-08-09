'use client';

import { Users } from 'lucide-react';
import { Reveal, SectionHeading, StaggerGroup, StaggerItem } from '@/components/reveal';
import { Card } from '@/components/ui/card';
import { workshops } from '@/lib/data';

export function Workshops() {
  return (
    <section id="workshops" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Workshops"
          title="Professional Development"
          subtitle="Training programs and workshops attended to strengthen research and technical skills."
        />

        <StaggerGroup className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {workshops.map((w) => (
            <StaggerItem key={w.title}>
              <Card className="group glass-card rounded-2xl p-5 h-full text-center hover:border-primary/30 transition-all hover:-translate-y-1 hover:shadow-lg">
                <div className="h-12 w-12 mx-auto rounded-xl bg-primary/10 grid place-items-center mb-4 group-hover:bg-primary/15 group-hover:scale-110 transition-all">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-base mb-1.5">{w.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{w.host}</p>
                <span className="inline-block mt-3 text-xs font-medium text-primary rounded-full bg-primary/10 px-2.5 py-1">
                  {w.year}
                </span>
              </Card>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
