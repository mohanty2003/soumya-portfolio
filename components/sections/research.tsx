'use client';

import { motion } from 'framer-motion';
import { Reveal, SectionHeading, StaggerGroup, StaggerItem } from '@/components/reveal';
import { Card } from '@/components/ui/card';
import { researchInterests } from '@/lib/data';

export function Research() {
  return (
    <section id="research" className="relative py-24 sm:py-32 bg-secondary/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Research Interests"
          title="Six Domains, One Mission"
          subtitle="A focused exploration of cryogenic engineering and the thermal-fluid sciences that underpin it."
        />

        <StaggerGroup className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {researchInterests.map((item) => (
            <StaggerItem key={item.title}>
              <Card className="group relative glass-card rounded-2xl p-6 h-full overflow-hidden hover:border-primary/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-primary/5 group-hover:bg-primary/10 transition-colors" />
                <div className="relative">
                  <div className="h-12 w-12 rounded-xl bg-primary/10 grid place-items-center mb-4 group-hover:bg-primary/15 group-hover:scale-110 transition-transform">
                    <item.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-display font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed text-pretty">
                    {item.description}
                  </p>
                </div>
                <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-primary group-hover:w-full transition-all duration-500" />
              </Card>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
