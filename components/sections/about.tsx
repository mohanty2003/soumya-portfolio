'use client';

import { motion, useInView } from 'framer-motion';
import * as React from 'react';
import { Reveal, SectionHeading } from '@/components/reveal';
import { Card } from '@/components/ui/card';
import { aboutParagraphs, aboutStats } from '@/lib/data';

function AnimatedNumber({ value, suffix }: { value: number; suffix: string }) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [display, setDisplay] = React.useState(0);

  React.useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const duration = 1400;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(eased * value));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="About"
          title="Dedicated to the Science of Extreme Cold"
          subtitle="Bridging numerical simulation and real-world cryogenic applications through rigorous thermal engineering research."
        />

        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-14 items-start">
          {/* Photo */}
          <Reveal>
            <div className="relative mx-auto max-w-sm lg:max-w-none">
              <div className="absolute -inset-3 bg-gradient-to-tr from-primary/15 to-transparent rounded-[1.5rem] blur-xl" />
              <Card className="relative overflow-hidden rounded-[1.5rem] shadow-xl border-border/50">
                <div className="aspect-[4/5] bg-gradient-to-b from-accent to-card grid place-items-center">
                  <div className="text-center">
                    <div className="mx-auto h-24 w-24 rounded-full bg-gradient-to-b from-primary/30 to-primary/5 grid place-items-center mb-3">
                      <span className="font-display text-2xl font-bold text-primary">SR</span>
                    </div>
                    <p className="font-display font-semibold">{profileName()}</p>
                    <p className="text-sm text-muted-foreground">Ph.D. Research Scholar</p>
                  </div>
                </div>
              </Card>
            </div>
          </Reveal>

          {/* Bio */}
          <div className="flex flex-col">
            {aboutParagraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p className="text-muted-foreground leading-relaxed text-pretty mb-5 text-[15px] sm:text-base">
                  {p}
                </p>
              </Reveal>
            ))}

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
              {aboutStats.map((s, i) => (
                <Reveal key={s.label} delay={i * 0.06}>
                  <Card className="glass-card rounded-2xl p-4 text-center hover:border-primary/30 transition-colors">
                    <div className="font-display text-2xl sm:text-3xl font-bold text-primary">
                      <AnimatedNumber value={s.value} suffix={s.suffix} />
                    </div>
                    <div className="text-[11px] sm:text-xs text-muted-foreground mt-1 font-medium">
                      {s.label}
                    </div>
                  </Card>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function profileName() {
  return 'Soumya Ranjan Mohanty';
}
