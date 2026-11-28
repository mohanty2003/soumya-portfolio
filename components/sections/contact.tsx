'use client';

import * as React from 'react';
import {
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  BookOpen,
  Copy,
  Check,
} from 'lucide-react';
import { SectionHeading } from '@/components/reveal';
import { profile } from '@/lib/data';

const profileLinks = [
  { icon: BookOpen, label: 'Google Scholar', href: profile.scholar },
  { icon: ExternalLink, label: 'ORCID', href: profile.orcid },
  { icon: ExternalLink, label: 'ResearchGate', href: profile.researchgate },
  { icon: ExternalLink, label: 'LinkedIn', href: profile.linkedin },
];

export function Contact() {
  const [copied, setCopied] = React.useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact">
      <SectionHeading
        eyebrow="Contact"
        title="Get in touch"
        subtitle="Open to research collaborations, conference invitations, and academic discussions in cryogenic engineering and CFD."
      />

      <div className="grid lg:grid-cols-[1.3fr_1fr] gap-8 items-start">
        {/* Left: Large serif email + copy button + details */}
        <div className="space-y-6">
          <div className="rounded-2xl bg-black/25 border border-border/70 p-6">
            <p className="text-xs uppercase tracking-[0.15em] text-muted-foreground mb-2">
              Direct Email
            </p>
            <p className="font-display text-xl sm:text-3xl text-foreground select-all break-all">
              {profile.email}
            </p>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <button
                onClick={copyEmail}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-foreground px-4 py-2 rounded-full bg-gradient-to-r from-primary to-mint hover:opacity-90 transition-opacity shadow-sm"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    Copied to clipboard
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy email
                  </>
                )}
              </button>

              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground px-4 py-2 rounded-full glass hover:border-primary/40 transition-colors"
              >
                <Mail className="h-3.5 w-3.5 text-primary" />
                Open mail client
              </a>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <a
              href={`tel:${profile.phone}`}
              className="flex items-center gap-3 p-4 rounded-xl bg-black/20 border border-border/60 hover:border-primary/40 transition-colors"
            >
              <div className="h-9 w-9 rounded-lg bg-primary/10 border border-primary/20 grid place-items-center shrink-0">
                <Phone className="h-4 w-4 text-primary" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Phone</p>
                <p className="text-xs sm:text-sm font-medium text-foreground truncate">
                  {profile.phone}
                </p>
              </div>
            </a>

            <a
              href="https://www.google.com/maps?q=National+Institute+of+Technology+Rourkela"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-4 rounded-xl bg-black/20 border border-border/60 hover:border-primary/40 transition-colors"
            >
              <div className="h-9 w-9 rounded-lg bg-mint/10 border border-mint/20 grid place-items-center shrink-0">
                <MapPin className="h-4 w-4 text-mint" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Affiliation</p>
                <p className="text-xs sm:text-sm font-medium text-foreground truncate">
                  NIT Rourkela, Odisha
                </p>
              </div>
            </a>
          </div>
        </div>

        {/* Right: Academic profile pills + compact map */}
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {profileLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-primary px-3.5 py-2 rounded-full glass hover:border-primary/40 transition-all"
              >
                <link.icon className="h-3.5 w-3.5" />
                {link.label}
              </a>
            ))}
          </div>

          <div className="rounded-2xl border border-border/70 overflow-hidden h-[220px] bg-black/30">
            <iframe
              title="NIT Rourkela Location"
              src="https://www.google.com/maps?q=National+Institute+of+Technology+Rourkela&output=embed"
              className="w-full h-full grayscale contrast-125 opacity-85 hover:opacity-100 hover:grayscale-0 transition-all duration-300"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
