import { motion } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';
import { education } from '@/data/education';
import { fadeUp, staggerContainer, viewportOnce } from '@/animations/variants';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

/** Education entries rendered as a compact timeline of cards. */
export function EducationTimeline() {
  return (
    <motion.div
      variants={staggerContainer(0.1)}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="space-y-5"
    >
      {education.map((item) => (
        <motion.div key={item.id} variants={fadeUp}>
          <Card interactive className="flex flex-col gap-4 p-6 sm:flex-row sm:items-start">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent-soft">
              <GraduationCap size={22} />
            </span>
            <div className="min-w-0">
              <h3 className="font-display text-lg font-semibold text-content">{item.institution}</h3>
              <p className="mt-1 text-sm font-medium text-accent-soft">{item.degree}</p>
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-content-subtle">
                <span>{item.period}</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin size={12} />
                  {item.location}
                </span>
              </div>
            </div>
            <div className="sm:ml-auto">
              <Badge variant="accent">{item.score}</Badge>
            </div>
          </Card>
        </motion.div>
      ))}
    </motion.div>
  );
}
