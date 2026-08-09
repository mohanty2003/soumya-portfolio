'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  FileText,
  BookOpen,
  ExternalLink,
  Copy,
  Check,
  Heart,
  Filter,
} from 'lucide-react';
import { Reveal, SectionHeading } from '@/components/reveal';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from '@/components/ui/tabs';
import { publications, type Publication } from '@/lib/data';
import { cn } from '@/lib/utils';

function PublicationCard({ pub }: { pub: Publication }) {
  const [copied, setCopied] = React.useState(false);
  const [fav, setFav] = React.useState(false);

  const copyCitation = () => {
    navigator.clipboard.writeText(pub.citation);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="group glass-card rounded-2xl p-5 hover:border-primary/30 transition-all hover:shadow-lg">
        <div className="flex items-start gap-4">
          <div className="hidden sm:grid h-11 w-11 shrink-0 rounded-xl bg-primary/10 place-items-center group-hover:bg-primary/15 transition-colors">
            {pub.type === 'journal' ? (
              <BookOpen className="h-5 w-5 text-primary" />
            ) : (
              <FileText className="h-5 w-5 text-primary" />
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-display font-semibold text-[15px] leading-snug text-pretty">
                {pub.title}
              </h3>
              <button
                onClick={() => setFav((v) => !v)}
                className="shrink-0 text-muted-foreground hover:text-primary transition-colors"
                aria-label="Favorite"
              >
                <Heart className={cn('h-4 w-4', fav && 'fill-primary text-primary')} />
              </button>
            </div>

            <p className="text-sm text-muted-foreground mt-1.5">{pub.authors}</p>

            <div className="flex flex-wrap items-center gap-2 mt-3">
              <span className="text-xs font-medium text-primary bg-primary/10 rounded-full px-2.5 py-1">
                {pub.venue}
              </span>
              <span className="text-xs text-muted-foreground">{pub.year}</span>
            </div>

            <div className="flex flex-wrap gap-2 mt-4">
              <Button
                variant="outline"
                size="sm"
                className="h-8 rounded-full text-xs"
                asChild
              >
                <a href={`https://doi.org/${pub.doi}`} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-3.5 w-3.5 mr-1" />
                  DOI
                </a>
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="h-8 rounded-full text-xs"
                onClick={copyCitation}
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 mr-1 text-green-500" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 mr-1" />
                    Cite
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

export function Publications() {
  const [query, setQuery] = React.useState('');
  const [year, setYear] = React.useState('all');
  const [venue, setVenue] = React.useState('all');

  const years = React.useMemo(
    () => Array.from(new Set(publications.map((p) => p.year))).sort((a, b) => b - a),
    []
  );
  const venues = React.useMemo(
    () => Array.from(new Set(publications.map((p) => p.venue))).sort(),
    []
  );

  const filter = (list: Publication[]) =>
    list.filter((p) => {
      const q = query.toLowerCase();
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.authors.toLowerCase().includes(q) ||
        p.venue.toLowerCase().includes(q);
      const matchesYear = year === 'all' || p.year === Number(year);
      const matchesVenue = venue === 'all' || p.venue === venue;
      return matchesQuery && matchesYear && matchesVenue;
    });

  const journals = filter(publications.filter((p) => p.type === 'journal'));
  const conferences = filter(publications.filter((p) => p.type === 'conference'));

  const FilterBar = () => (
    <div className="flex flex-col sm:flex-row gap-3 mb-6">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search publications..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-9 rounded-full bg-card/50"
        />
      </div>
      <select
        value={year}
        onChange={(e) => setYear(e.target.value)}
        className="rounded-full bg-card/50 border border-input px-4 py-2 text-sm h-10 cursor-pointer"
      >
        <option value="all">All Years</option>
        {years.map((y) => (
          <option key={y} value={y}>{y}</option>
        ))}
      </select>
      <select
        value={venue}
        onChange={(e) => setVenue(e.target.value)}
        className="rounded-full bg-card/50 border border-input px-4 py-2 text-sm h-10 cursor-pointer max-w-[200px]"
      >
        <option value="all">All Venues</option>
        {venues.map((v) => (
          <option key={v} value={v}>{v}</option>
        ))}
      </select>
    </div>
  );

  const Empty = () => (
    <div className="text-center py-16 text-muted-foreground">
      <Filter className="h-8 w-8 mx-auto mb-3 opacity-50" />
      <p className="text-sm">No publications match your filters.</p>
    </div>
  );

  return (
    <section id="publications" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Publications"
          title="Peer-Reviewed Research Output"
          subtitle="Journal articles and conference papers advancing cryogenic engineering and thermal sciences."
        />

        <Reveal>
          <Tabs defaultValue="journal" className="w-full">
            <div className="flex justify-center mb-8">
              <TabsList className="rounded-full p-1">
                <TabsTrigger value="journal" className="rounded-full px-5">
                  Journal ({publications.filter((p) => p.type === 'journal').length})
                </TabsTrigger>
                <TabsTrigger value="conference" className="rounded-full px-5">
                  Conference ({publications.filter((p) => p.type === 'conference').length})
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="journal">
              <FilterBar />
              <motion.div layout className="grid gap-4">
                <AnimatePresence mode="popLayout">
                  {journals.map((p) => (
                    <PublicationCard key={p.doi} pub={p} />
                  ))}
                </AnimatePresence>
              </motion.div>
              {journals.length === 0 && <Empty />}
            </TabsContent>

            <TabsContent value="conference">
              <FilterBar />
              <motion.div layout className="grid gap-4">
                <AnimatePresence mode="popLayout">
                  {conferences.map((p) => (
                    <PublicationCard key={p.doi} pub={p} />
                  ))}
                </AnimatePresence>
              </motion.div>
              {conferences.length === 0 && <Empty />}
            </TabsContent>
          </Tabs>
        </Reveal>
      </div>
    </section>
  );
}
