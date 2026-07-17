import { motion } from 'framer-motion';
import { certifications } from '@/data/certifications';
import { fadeUp, staggerContainer, viewportOnce } from '@/animations/variants';

/** Certifications rendered as compact, hover-animated cards. */
export function CertificationGrid() {
  return (
    <motion.div
      variants={staggerContainer(0.08)}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="grid gap-4 sm:grid-cols-2"
    >
      {certifications.map(({ id, name, issuer, icon: Icon }) => (
        <motion.div
          key={id}
          variants={fadeUp}
          className="group flex items-center gap-4 rounded-xl border border-border bg-surface/60 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40"
        >
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-accent/25 bg-accent/10 text-accent-soft transition-transform duration-300 group-hover:scale-110">
            <Icon size={20} />
          </span>
          <div className="min-w-0">
            <p className="font-medium text-content">{name}</p>
            <p className="text-sm text-content-subtle">{issuer}</p>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}
