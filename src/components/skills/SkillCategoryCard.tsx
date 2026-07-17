import { motion } from 'framer-motion';
import type { SkillCategory } from '@/types';
import { fadeUp } from '@/animations/variants';
import { Card } from '@/components/ui/Card';
import { Tooltip } from '@/components/ui/Tooltip';

/** A single skill group rendered as an interactive card of skill pills. */
export function SkillCategoryCard({ category }: { category: SkillCategory }) {
  const { title, icon: Icon, description, skills } = category;

  return (
    <motion.div variants={fadeUp} className="h-full">
      <Card interactive className="flex h-full flex-col p-5">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-accent/25 bg-accent/10 text-accent-soft">
            <Icon size={18} />
          </span>
          <h3 className="font-display text-base font-semibold text-content">{title}</h3>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-content-muted">{description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {skills.map((skill) => {
            const pill = (
              <span className="inline-flex cursor-default items-center rounded-lg border border-border bg-surface-elevated/60 px-2.5 py-1 font-mono text-xs text-content-muted transition-colors hover:border-accent/40 hover:text-content">
                {skill.name}
              </span>
            );
            return skill.note ? (
              <Tooltip key={skill.name} label={skill.note}>
                {pill}
              </Tooltip>
            ) : (
              <span key={skill.name}>{pill}</span>
            );
          })}
        </div>
      </Card>
    </motion.div>
  );
}
