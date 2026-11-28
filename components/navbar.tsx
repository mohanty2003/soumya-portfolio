'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export type TabId =
  | 'bio'
  | 'research'
  | 'academics'
  | 'publications'
  | 'workshops'
  | 'gallery'
  | 'contact';

export const tabs: { id: TabId; label: string }[] = [
  { id: 'bio', label: 'Bio' },
  { id: 'research', label: 'Current research' },
  { id: 'academics', label: 'Academics' },
  { id: 'publications', label: 'Publications' },
  { id: 'workshops', label: 'Workshops' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({
  activeTab,
  onTabChange,
}: {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
}) {
  return (
    <div className="sticky top-0 z-30 mt-7 py-2.5 bg-background/80 backdrop-blur-md">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6">
        <nav
          aria-label="Portfolio sections"
          className="inline-flex max-w-full items-center gap-1 p-1.5 rounded-full glass shadow-lg overflow-x-auto no-scrollbar"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'px-3.5 sm:px-4 py-1.5 rounded-full text-xs sm:text-[13px] font-medium whitespace-nowrap transition-all duration-200',
                  isActive
                    ? 'bg-gradient-to-r from-primary to-mint text-primary-foreground font-semibold shadow-sm'
                    : 'text-muted-foreground hover:text-foreground hover:bg-white/5'
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
