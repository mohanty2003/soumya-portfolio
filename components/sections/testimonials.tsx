'use client';

import { Quote } from 'lucide-react';
import { Reveal, SectionHeading, StaggerGroup, StaggerItem } from '@/components/reveal';
import { Card } from '@/components/ui/card';
import { testimonials } from '@/lib/data';

export function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 sm:py-32 bg-secondary/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Testimonials"
          title="Words from Collaborators"
          subtitle="Insights from advisors, collaborators, and the research community."
        />

        <StaggerGroup className="grid md:grid-cols-3 gap-5">
          {testimonials.map((t) => (
            <StaggerItem key={t.name}>
              <Card className="glass-card rounded-2xl p-6 h-full flex flex-col hover:border-primary/30 transition-colors">
                <Quote className="h-8 w-8 text-primary/30 mb-4" />
                <p className="text-sm text-foreground/90 leading-relaxed text-pretty flex-1">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-5 pt-4 border-t border-border/50">
                  <p className="font-display font-semibold text-sm">{t.name}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{t.role}</p>
                </div>
              </Card>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
