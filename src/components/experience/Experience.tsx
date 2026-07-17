import { motion } from 'framer-motion';
import { experiences } from '@/data/experience';
import { staggerContainer, viewportOnce } from '@/animations/variants';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ExperienceCard } from './ExperienceCard';

/** Vertical experience timeline with expandable role cards. */
export function Experience() {
  return (
    <Section id="experience" aria-label="Professional experience">
      <SectionHeading
        eyebrow="03 — Experience"
        title="Three roles, one throughline: reliable backend delivery"
        description="From internship to team lead. Expand any role to see the detail."
      />

      <motion.div
        variants={staggerContainer(0.12)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="relative mt-14"
      >
        {/* Timeline spine */}
        <span
          aria-hidden
          className="absolute left-4 top-2 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-accent/50 via-border-strong to-transparent sm:left-5"
        />
        <div className="space-y-6">
          {experiences.map((item, index) => (
            <ExperienceCard key={item.id} item={item} defaultOpen={index === 0} />
          ))}
        </div>
      </motion.div>
    </Section>
  );
}
