import { motion } from 'framer-motion';
import { projects } from '@/data/projects';
import { staggerContainer, viewportOnce } from '@/animations/variants';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ProjectCard } from './ProjectCard';

/** Featured projects presented as structured case studies. */
export function Projects() {
  return (
    <Section id="projects" aria-label="Featured projects" className="bg-bg-secondary/30">
      <SectionHeading
        eyebrow="04 — Projects"
        title="Case studies in secure, extensible service design"
        description="Two Spring Boot projects, each framed as problem, solution, architecture, and outcome."
      />

      <motion.div
        variants={staggerContainer(0.15)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-14 grid gap-6 lg:grid-cols-2"
      >
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </motion.div>
    </Section>
  );
}
