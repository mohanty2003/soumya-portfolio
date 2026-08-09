'use client';

import { Mail, ExternalLink } from 'lucide-react';
import { profile } from '@/lib/data';

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Research', href: '#research' },
  { label: 'Education', href: '#education' },
  { label: 'Publications', href: '#publications' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

const socials = [
  { label: 'ORCID', href: profile.orcid },
  { label: 'Google Scholar', href: profile.scholar },
  { label: 'LinkedIn', href: profile.linkedin },
  { label: 'ResearchGate', href: profile.researchgate },
];

export function Footer() {
  return (
    <footer className="relative border-t border-border/50 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="h-8 w-8 rounded-lg bg-primary/10 grid place-items-center">
                <span className="font-display font-bold text-primary text-sm">SR</span>
              </div>
              <span className="font-display font-semibold text-sm">{profile.name}</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              {profile.position} at {profile.institution}.
            </p>
          </div>

          {/* Nav */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
              Navigation
            </p>
            <div className="grid grid-cols-2 gap-2">
              {navItems.map((n) => (
                <button
                  key={n.href}
                  onClick={() => document.querySelector(n.href)?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-sm text-muted-foreground hover:text-primary text-left transition-colors"
                >
                  {n.label}
                </button>
              ))}
            </div>
          </div>

          {/* Socials */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
              Connect
            </p>
            <div className="flex flex-col gap-2">
              <a
                href={`mailto:${profile.email}`}
                className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1.5"
              >
                <Mail className="h-3.5 w-3.5" />
                {profile.email}
              </a>
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1.5"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Quote */}
        <div className="border-t border-border/50 pt-8 pb-6 text-center">
          <p className="font-display text-base sm:text-lg italic text-foreground/80 text-balance">
            &ldquo;Advancing Cryogenic Engineering Through Research &amp; Innovation.&rdquo;
          </p>
        </div>

        {/* Copyright */}
        <div className="border-t border-border/50 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Designed with precision for academic excellence.
          </p>
        </div>
      </div>
    </footer>
  );
}
