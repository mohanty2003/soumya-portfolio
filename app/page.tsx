'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Hero } from '@/components/sections/hero';
import { Navbar, tabs, type TabId } from '@/components/navbar';
import { About } from '@/components/sections/about';
import { Research } from '@/components/sections/research';
import { Education } from '@/components/sections/education';
import { Publications } from '@/components/sections/publications';
import { Workshops } from '@/components/sections/workshops';
import { Gallery } from '@/components/sections/gallery';
import { Contact } from '@/components/sections/contact';
import { Footer } from '@/components/sections/footer';

const validTabs = new Set<string>(tabs.map((t) => t.id));

function getTabFromHash(): TabId {
  if (typeof window === 'undefined') return 'bio';
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (validTabs.has(hash)) return hash as TabId;
  return 'bio';
}

export default function Home() {
  const [activeTab, setActiveTab] = React.useState<TabId>('bio');

  React.useEffect(() => {
    setActiveTab(getTabFromHash());
    const onHashChange = () => setActiveTab(getTabFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleTabChange = (tab: TabId) => {
    setActiveTab(tab);
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#${tab}`);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Hero />
      <Navbar activeTab={activeTab} onTabChange={handleTabChange} />

      <main className="flex-1 mx-auto w-full max-w-[1100px] px-4 sm:px-6 pt-3 pb-8">
        <div className="glass rounded-[22px] p-5 sm:p-8 lg:p-10 shadow-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              {activeTab === 'bio' && <About />}
              {activeTab === 'research' && <Research />}
              {activeTab === 'academics' && <Education />}
              {activeTab === 'publications' && <Publications />}
              {activeTab === 'workshops' && <Workshops />}
              {activeTab === 'gallery' && <Gallery />}
              {activeTab === 'contact' && <Contact />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      <Footer />
    </div>
  );
}
