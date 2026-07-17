import { motion } from 'framer-motion';
import { skillCategories } from '@/data/skills';
import { staggerContainer, viewportOnce } from '@/animations/variants';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SkillCategoryCard } from './SkillCategoryCard';

/** Technical skills grouped by discipline into interactive cards. */
export function Skills() {
  return (
    <Section id="skills" aria-label="Technical skills" className="bg-bg-secondary/30">
      <SectionHeading
        eyebrow="02 — Skills"
        title="A full backend toolkit, from language internals to cloud"
        description="Grouped by discipline. Hover a skill with a marker for extra detail."
      />

      <motion.div
        variants={staggerContainer(0.06)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {skillCategories.map((category) => (
          <SkillCategoryCard key={category.id} category={category} />
        ))}
      </motion.div>
    </Section>
  );
}
