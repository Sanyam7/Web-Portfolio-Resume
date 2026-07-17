import { motion } from 'framer-motion';
import { fadeUp, staggerContainer, viewportOnce } from '@/animations/variants';
import { cn } from '@/utils/cn';

interface SectionHeadingProps {
  /** Small monospace eyebrow label, e.g. "01 — About". */
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

/** Consistent, animated section header used at the top of every section. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      variants={staggerContainer(0.1)}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className={cn(
        'flex flex-col gap-4',
        align === 'center' && 'items-center text-center',
        className,
      )}
    >
      <motion.span
        variants={fadeUp}
        className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-accent-soft"
      >
        <span className="h-px w-6 bg-accent/60" aria-hidden />
        {eyebrow}
      </motion.span>
      <motion.h2
        variants={fadeUp}
        className="max-w-2xl font-display text-display-md font-semibold text-content"
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          variants={fadeUp}
          className={cn(
            'max-w-2xl text-base leading-relaxed text-content-muted',
            align === 'center' && 'mx-auto',
          )}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}
