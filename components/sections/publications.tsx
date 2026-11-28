'use client';

import * as React from 'react';
import { ExternalLink, Copy, Check, Search } from 'lucide-react';
import { SectionHeading } from '@/components/reveal';
import { publications, type Publication } from '@/lib/data';
import { cn } from '@/lib/utils';

function formatAuthors(authors: string) {
  const parts = authors.split(/(S\. R\. Mohanty)/g);
  return parts.map((part, i) =>
    part === 'S. R. Mohanty' ? (
      <strong key={i} className="font-semibold text-foreground">
        {part}
      </strong>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

function PublicationEntry({ pub }: { pub: Publication }) {
  const [copied, setCopied] = React.useState(false);

  const copyCitation = () => {
    navigator.clipboard.writeText(pub.citation);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <article className="py-5 first:pt-2 last:pb-0 grid sm:grid-cols-[84px_1fr] gap-2 sm:gap-6 items-start">
      {/* Large serif year */}
      <div className="flex sm:flex-col items-center sm:items-start justify-between gap-2">
        <span className="font-display text-2xl sm:text-[1.75rem] leading-none tabular-nums gradient-text">
          {pub.year}
        </span>
        <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/[0.04] border border-border/60 text-muted-foreground">
          {pub.type}
        </span>
      </div>

      {/* Title, authors, venue, actions */}
      <div className="min-w-0">
        <h3 className="font-display text-base sm:text-lg font-normal text-foreground leading-snug">
          {pub.title}
        </h3>
        <p className="text-xs sm:text-sm text-muted-foreground mt-1.5">
          {formatAuthors(pub.authors)}
        </p>
        <p className="text-xs sm:text-sm italic text-muted-foreground/75 mt-0.5">
          {pub.venue}
        </p>

        <div className="flex flex-wrap items-center gap-4 mt-2.5">
          <a
            href={`https://doi.org/${pub.doi}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
          >
            <ExternalLink className="h-3 w-3" />
            Read the paper
          </a>
          <button
            onClick={copyCitation}
            className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3 text-mint" />
                <span className="text-mint">Citation copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" />
                Copy citation
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}

type TabType = 'all' | 'journal' | 'conference';

export function Publications() {
  const [tab, setTab] = React.useState<TabType>('all');
  const [query, setQuery] = React.useState('');

  const filtered = React.useMemo(() => {
    let list = [...publications].sort((a, b) => b.year - a.year);
    if (tab !== 'all') list = list.filter((p) => p.type === tab);
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.authors.toLowerCase().includes(q) ||
          p.venue.toLowerCase().includes(q)
      );
    }
    return list;
  }, [tab, query]);

  const counts = {
    all: publications.length,
    journal: publications.filter((p) => p.type === 'journal').length,
    conference: publications.filter((p) => p.type === 'conference').length,
  };

  const tabs: { key: TabType; label: string }[] = [
    { key: 'all', label: `All (${counts.all})` },
    { key: 'journal', label: `Journals (${counts.journal})` },
    { key: 'conference', label: `Conferences (${counts.conference})` },
  ];

  return (
    <section id="publications">
      <SectionHeading
        eyebrow="Publications"
        title="Peer-Reviewed Research Output"
        subtitle="Journal articles and conference proceedings in cryogenic engineering and thermal sciences."
      />

      {/* Filter & Search bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-border/50">
        <div className="flex flex-wrap gap-1.5">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={cn(
                'px-3.5 py-1.5 rounded-full text-xs font-medium transition-all border',
                tab === t.key
                  ? 'bg-primary/15 text-primary border-primary/35'
                  : 'bg-white/[0.03] text-muted-foreground border-border/60 hover:text-foreground'
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-60">
          <Search className="h-3.5 w-3.5 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            placeholder="Filter by title, venue…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full text-xs bg-black/25 border border-border/70 rounded-full pl-8 pr-3.5 py-2 text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary/50"
          />
        </div>
      </div>

      {/* Publications List */}
      <div className="divide-y divide-border/50">
        {filtered.length > 0 ? (
          filtered.map((pub) => <PublicationEntry key={pub.doi} pub={pub} />)
        ) : (
          <p className="text-center text-muted-foreground py-12 text-sm">
            No publications match your search.
          </p>
        )}
      </div>
    </section>
  );
}
