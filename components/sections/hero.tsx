'use client';

import * as React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, FileText, User, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { profile, keywords } from '@/lib/data';

function Particles() {
  const particles = React.useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3 + 1.5,
        duration: Math.random() * 8 + 8,
        delay: Math.random() * 6,
      })),
    []
  );
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-primary/30"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
          }}
          animate={{ y: [0, -30, 0], opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
}

export function Hero() {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const yMesh = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const yContent = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="home" ref={ref} className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background layers */}
      <motion.div style={{ y: yMesh }} className="absolute inset-0 mesh-gradient animate-gradient-shift" />
      <div className="absolute inset-0 grid-overlay opacity-40 mask-fade-b" />
      <Particles />
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/20 to-background" />

      <motion.div style={{ y: yContent, opacity }} className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 w-full">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-8 items-center">
          {/* Left content */}
          <div className="flex flex-col items-start text-left">
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5 text-xs font-medium text-muted-foreground mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-75 animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              {profile.position} · NIT Rourkela
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-[3.5rem] font-bold leading-[1.05] tracking-tight text-balance"
            >
              Engineering the Future of{' '}
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-primary via-primary to-blue-400 bg-clip-text text-transparent">
                  Cryogenic Systems
                </span>
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  className="absolute -bottom-1 left-0 h-[3px] w-full origin-left bg-gradient-to-r from-primary/60 to-transparent rounded-full"
                />
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 max-w-xl text-base sm:text-lg text-muted-foreground text-pretty leading-relaxed"
            >
              {profile.heroSubtitle}
            </motion.p>

            {/* Animated keywords */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35, staggerChildren: 0.08 }}
              className="mt-6 flex flex-wrap gap-2"
            >
              {keywords.map((kw) => (
                <motion.span
                  key={kw}
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  whileHover={{ y: -2 }}
                  className="rounded-full border border-border/70 bg-card/50 backdrop-blur px-3 py-1 text-xs font-medium text-foreground/80"
                >
                  {kw}
                </motion.span>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Button onClick={() => document.querySelector('#publications')?.scrollIntoView({ behavior: 'smooth' })} size="lg" className="rounded-full group">
                View Publications
                <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Button>
              <Button onClick={() => document.querySelector('#research')?.scrollIntoView({ behavior: 'smooth' })} variant="outline" size="lg" className="rounded-full">
                <FileText className="mr-1.5 h-4 w-4" />
                Research
              </Button>
              <Button variant="ghost" size="lg" className="rounded-full">
                <User className="mr-1.5 h-4 w-4" />
                Download CV
              </Button>
              <Button onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })} variant="ghost" size="lg" className="rounded-full">
                <Mail className="mr-1.5 h-4 w-4" />
                Contact
              </Button>
            </motion.div>
          </div>

          {/* Right image card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative hidden lg:block"
          >
            <div className="relative mx-auto max-w-sm">
              {/* Glow */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 via-blue-500/10 to-transparent rounded-[2rem] blur-2xl" />
              {/* Card */}
              <div className="relative rounded-[1.75rem] glass-card shadow-2xl overflow-hidden">
                <div className="aspect-[4/5] relative bg-gradient-to-b from-accent to-card">
                  {/* Placeholder portrait silhouette */}
                  <div className="absolute inset-0 grid place-items-center">
                    <div className="text-center">
                      <div className="mx-auto h-28 w-28 rounded-full bg-gradient-to-b from-primary/30 to-primary/5 grid place-items-center mb-4">
                        <span className="font-display text-3xl font-bold text-primary">SR</span>
                      </div>
                      <p className="font-display font-semibold text-lg">{profile.name}</p>
                      <p className="text-sm text-muted-foreground">{profile.position}</p>
                      <p className="text-xs text-muted-foreground mt-1">{profile.department}</p>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-card/80 via-transparent to-transparent" />
                </div>
                <div className="p-5 border-t border-border/50">
                  <p className="text-sm font-medium">{profile.institution}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{profile.location}</p>
                </div>
              </div>
              {/* Floating icons */}
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -left-6 top-12 glass-card rounded-2xl p-3 shadow-xl"
              >
                <svg viewBox="0 0 24 24" className="h-6 w-6 text-primary" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 2v20M2 12h20" strokeLinecap="round" />
                  <circle cx="12" cy="12" r="9" />
                </svg>
              </motion.div>
              <motion.div
                animate={{ y: [0, 14, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -right-5 bottom-20 glass-card rounded-2xl p-3 shadow-xl"
              >
                <svg viewBox="0 0 24 24" className="h-6 w-6 text-primary" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M3 17l6-6 4 4 8-8" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M21 7v6h-6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-1.5 text-muted-foreground"
        >
          <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
          <div className="h-9 w-5 rounded-full border border-border/70 flex justify-center pt-1.5">
            <div className="h-1.5 w-1 rounded-full bg-primary/60" />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
