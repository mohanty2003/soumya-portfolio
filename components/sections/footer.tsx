'use client';

import { profile } from '@/lib/data';

export function Footer() {
  return (
    <footer className="mx-auto max-w-[1100px] px-4 sm:px-6 pt-4 pb-10 text-center">
      <p className="text-xs text-muted-foreground/70">
        © {new Date().getFullYear()} {profile.name} · {profile.position} · {profile.institution}
      </p>
    </footer>
  );
}
