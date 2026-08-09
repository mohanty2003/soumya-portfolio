'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  ExternalLink,
  Check,
} from 'lucide-react';
import { Reveal, SectionHeading } from '@/components/reveal';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { profile } from '@/lib/data';

const links = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: 'Phone', value: profile.phone, href: `tel:${profile.phone}`, icon: Phone },
  { label: 'ORCID', value: '0000-0000-0000-0000', href: profile.orcid, icon: ExternalLink },
  { label: 'Google Scholar', value: 'View Profile', href: profile.scholar, icon: ExternalLink },
  { label: 'LinkedIn', value: 'Connect', href: profile.linkedin, icon: ExternalLink },
  { label: 'ResearchGate', value: 'View Profile', href: profile.researchgate, icon: ExternalLink },
];

export function Contact() {
  const [sent, setSent] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Connect"
          subtitle="Open to research collaborations, conference invitations, and academic discussions."
        />

        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-6">
          {/* Contact info + map */}
          <Reveal>
            <div className="flex flex-col gap-4 h-full">
              <Card className="glass-card rounded-2xl p-6">
                <div className="flex items-start gap-3 mb-5">
                  <div className="h-10 w-10 rounded-xl bg-primary/10 grid place-items-center shrink-0">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-display font-semibold text-sm">{profile.institution}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{profile.location}</p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  {links.map((l) => (
                    <a
                      key={l.label}
                      href={l.href}
                      target={l.href.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 rounded-xl border border-border/50 p-3 hover:border-primary/30 hover:bg-accent/50 transition-all"
                    >
                      <l.icon className="h-4 w-4 text-primary shrink-0" />
                      <div className="min-w-0">
                        <p className="text-[11px] text-muted-foreground">{l.label}</p>
                        <p className="text-xs font-medium truncate group-hover:text-primary transition-colors">
                          {l.value}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </Card>

              {/* Map */}
              <Card className="glass-card rounded-2xl overflow-hidden flex-1 min-h-[200px]">
                <iframe
                  title="NIT Rourkela Location"
                  src="https://www.google.com/maps?q=National+Institute+of+Technology+Rourkela&output=embed"
                  className="w-full h-full min-h-[200px] grayscale-[0.3]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </Card>
            </div>
          </Reveal>

          {/* Contact form */}
          <Reveal delay={0.08}>
            <Card className="glass-card rounded-2xl p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">Name</label>
                    <Input placeholder="Your name" required className="rounded-xl" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">Email</label>
                    <Input type="email" placeholder="you@example.com" required className="rounded-xl" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Subject</label>
                  <Input placeholder="What is this about?" required className="rounded-xl" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Message</label>
                  <Textarea
                    placeholder="Your message..."
                    required
                    rows={5}
                    className="rounded-xl resize-none"
                  />
                </div>
                <Button type="submit" size="lg" className="w-full rounded-xl group">
                  {sent ? (
                    <>
                      <Check className="mr-1.5 h-4 w-4" />
                      Message Sent
                    </>
                  ) : (
                    <>
                      <Send className="mr-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
