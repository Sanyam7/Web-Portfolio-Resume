import { motion } from 'framer-motion';
import { expertise } from '@/data/expertise';
import { fadeUp, staggerContainer, viewportOnce } from '@/animations/variants';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';

/** Engineering-expertise pillars rendered as animated capability cards. */
export function Expertise() {
  return (
    <Section id="expertise" aria-label="Engineering expertise">
      <SectionHeading
        eyebrow="05 — Expertise"
        title="Where I go deep"
        description="The engineering areas I reach for most — each grounded in real, shipped work."
      />

      <motion.div
        variants={staggerContainer(0.07)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {expertise.map(({ id, title, description, icon: Icon }) => (
          <motion.div
            key={id}
            variants={fadeUp}
            className="group relative overflow-hidden rounded-2xl border border-border bg-surface/60 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40"
          >
            <div className="pointer-events-none absolute inset-0 bg-accent-gradient opacity-0 transition-opacity duration-300 group-hover:opacity-[0.06]" />
            <span className="relative inline-flex h-11 w-11 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent-soft transition-transform duration-300 group-hover:scale-110">
              <Icon size={20} />
            </span>
            <h3 className="relative mt-4 font-display text-base font-semibold text-content">
              {title}
            </h3>
            <p className="relative mt-2 text-sm leading-relaxed text-content-muted">{description}</p>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
