import { motion } from 'framer-motion';
import { achievements } from '@/data/achievements';
import { fadeUp, staggerContainer, viewportOnce } from '@/animations/variants';

/** Career-highlight list: quantified wins presented as a scannable strip. */
export function Highlights() {
  return (
    <motion.ul
      variants={staggerContainer(0.08)}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="space-y-3"
    >
      {achievements.map(({ id, label, icon: Icon }) => (
        <motion.li
          key={id}
          variants={fadeUp}
          className="flex items-start gap-3 rounded-xl border border-border bg-surface/50 p-4"
        >
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-accent/25 bg-accent/10 text-accent-soft">
            <Icon size={16} />
          </span>
          <span className="text-sm leading-relaxed text-content-muted">{label}</span>
        </motion.li>
      ))}
    </motion.ul>
  );
}
