import { Navbar } from '@/components/navbar';
import { Hero } from '@/components/sections/hero';
import { About } from '@/components/sections/about';
import { Research } from '@/components/sections/research';
import { Education } from '@/components/sections/education';
import { Experience } from '@/components/sections/experience';
import { Publications } from '@/components/sections/publications';
import { Achievements } from '@/components/sections/achievements';
import { Workshops } from '@/components/sections/workshops';
import { Gallery } from '@/components/sections/gallery';
import { Skills } from '@/components/sections/skills';
import { Metrics } from '@/components/sections/metrics';
import { Testimonials } from '@/components/sections/testimonials';
import { Contact } from '@/components/sections/contact';
import { Footer } from '@/components/sections/footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Research />
        <Education />
        <Experience />
        <Publications />
        <Achievements />
        <Workshops />
        <Gallery />
        <Skills />
        <Metrics />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
