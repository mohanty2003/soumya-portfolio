'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen,
  ExternalLink,
  Download,
  MapPin,
} from 'lucide-react';
import { profile } from '@/lib/data';

const profileLinks = [
  { label: 'Google Scholar', href: profile.scholar, icon: BookOpen },
  { label: 'ORCID', href: profile.orcid, icon: ExternalLink },
  { label: 'ResearchGate', href: profile.researchgate, icon: ExternalLink },
  { label: 'LinkedIn', href: profile.linkedin, icon: ExternalLink },
];

export function Hero() {
  const nameParts = profile.name.split(' ');
  const firstName = nameParts.slice(0, -1).join(' ');
  const lastName = nameParts[nameParts.length - 1];

  return (
    <header className="relative">
      {/* Top atmospheric midnight banner */}
      <div
        className="h-32 sm:h-44 w-full relative overflow-hidden"
        style={{
          background:
            'radial-gradient(ellipse 65% 90% at 20% 20%, hsl(215 75% 62% / 0.22), transparent 70%), radial-gradient(ellipse 55% 80% at 85% 30%, hsl(162 48% 52% / 0.16), transparent 70%), linear-gradient(180deg, hsl(222 47% 10%) 0%, hsl(222 47% 7%) 100%)',
        }}
      >
        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(to right, hsl(215 75% 62%) 1px, transparent 1px), linear-gradient(to bottom, hsl(215 75% 62%) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-background to-transparent" />
      </div>

      {/* Overlapping identity row */}
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 -mt-16 sm:-mt-24 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row items-center sm:items-end gap-5 sm:gap-8"
        >
          {/* Circular portrait with conic gradient ring */}
          <div className="gradient-ring shrink-0 shadow-2xl">
            <div className="h-32 w-32 sm:h-40 sm:w-40 rounded-full bg-card flex flex-col items-center justify-center overflow-hidden border-2 border-background">
              {/* Replace with <img src="/photo.jpg" alt={profile.name} className="h-full w-full object-cover" /> when available */}
              <span className="font-display text-4xl sm:text-5xl italic gradient-text select-none">
                SR
              </span>
              <span className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground mt-1">
                NIT Rourkela
              </span>
            </div>
          </div>

          {/* Name, role, and profile links */}
          <div className="text-center sm:text-left pb-1 flex-1 min-w-0">
            <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.25rem] font-normal tracking-tight leading-[1.08] text-foreground">
              {firstName}{' '}
              <em className="italic gradient-text not-italic sm:italic">
                {lastName}
              </em>
            </h1>

            <p className="mt-2.5 text-sm sm:text-base text-muted-foreground leading-relaxed">
              <span className="text-foreground/90 font-medium">{profile.position}</span>
              {' · '}
              Cryogenics, Heat Transfer &amp; CFD
            </p>
            <p className="text-xs sm:text-sm text-muted-foreground/80 flex items-center justify-center sm:justify-start gap-1.5 mt-0.5">
              <span>{profile.department} · {profile.institution}</span>
              <span className="hidden md:inline text-muted-foreground/50">·</span>
              <span className="hidden md:inline-flex items-center gap-1 text-muted-foreground/70">
                <MapPin className="h-3 w-3" />
                Rourkela, India
              </span>
            </p>

            {/* Pill links */}
            <div className="mt-4 flex flex-wrap items-center justify-center sm:justify-start gap-2">
              {profileLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-primary px-3 py-1.5 rounded-full glass hover:border-primary/40 transition-all"
                >
                  <link.icon className="h-3 w-3" />
                  {link.label}
                </a>
              ))}
              <a
                href="/cv.pdf"
                download
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-foreground px-3.5 py-1.5 rounded-full bg-gradient-to-r from-primary to-mint hover:opacity-90 transition-opacity shadow-sm"
              >
                <Download className="h-3 w-3" />
                Download CV
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </header>
  );
}
