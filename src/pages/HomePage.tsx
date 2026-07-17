import { Seo } from '@/components/common/Seo';
import { SITE } from '@/constants';
import { Hero } from '@/components/hero/Hero';
import { About } from '@/components/about/About';
import { Skills } from '@/components/skills/Skills';
import { Experience } from '@/components/experience/Experience';
import { Projects } from '@/components/projects/Projects';
import { Expertise } from '@/components/expertise/Expertise';
import { Education } from '@/components/education/Education';
import { Contact } from '@/components/contact/Contact';

/** The portfolio's single content page, composed of independent sections. */
export function HomePage() {
  return (
    <>
      <Seo title={SITE.title} description={SITE.description} path="/" />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Expertise />
      <Education />
      <Contact />
    </>
  );
}
