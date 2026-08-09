'use client';

import * as React from 'react';
import { useInView } from 'framer-motion';
import { Reveal, SectionHeading, StaggerGroup, StaggerItem } from '@/components/reveal';
import { Card } from '@/components/ui/card';
import { metrics, profile } from '@/lib/data';

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [display, setDisplay] = React.useState(0);

  React.useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const duration = 1600;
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

export function Metrics() {
  return (
    <section className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <StaggerGroup className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.map((m) => (
            <StaggerItem key={m.label}>
              <Card className="glass-card rounded-2xl p-6 text-center hover:border-primary/30 transition-colors">
                <div className="font-display text-3xl sm:text-4xl font-bold text-primary">
                  <Counter value={m.value} suffix={m.suffix} />
                </div>
                <div className="text-xs sm:text-sm text-muted-foreground mt-2 font-medium">{m.label}</div>
              </Card>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <div className="grid sm:grid-cols-2 gap-4 mt-4">
          <Reveal>
            <Card className="glass-card rounded-2xl p-5 flex items-center gap-4">
              <div className="h-10 w-10 rounded-xl bg-primary/10 grid place-items-center shrink-0">
                <span className="text-primary font-bold text-sm">PS</span>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Current Position</p>
                <p className="font-semibold text-sm">{profile.position}</p>
              </div>
            </Card>
          </Reveal>
          <Reveal delay={0.06}>
            <Card className="glass-card rounded-2xl p-5 flex items-center gap-4">
              <div className="h-10 w-10 rounded-xl bg-primary/10 grid place-items-center shrink-0">
                <span className="text-primary font-bold text-sm">NIT</span>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Institution</p>
                <p className="font-semibold text-sm">NIT Rourkela</p>
              </div>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
