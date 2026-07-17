import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Briefcase, ChevronDown, MapPin } from 'lucide-react';
import type { ExperienceItem } from '@/types';
import { fadeUp } from '@/animations/variants';
import { cn } from '@/utils/cn';
import { Badge } from '@/components/ui/Badge';

interface ExperienceCardProps {
  item: ExperienceItem;
  defaultOpen?: boolean;
}

/** Expandable timeline entry for a single role. */
export function ExperienceCard({ item, defaultOpen = false }: ExperienceCardProps) {
  const [open, setOpen] = useState(defaultOpen);
  const contentId = `exp-${item.id}`;

  return (
    <motion.div variants={fadeUp} className="relative pl-10 sm:pl-14">
      {/* Timeline node */}
      <span className="absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-full border border-border-strong bg-surface text-accent-soft sm:h-10 sm:w-10">
        <Briefcase size={16} />
        {item.current && (
          <span className="absolute -right-0.5 -top-0.5 flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-green-400" />
          </span>
        )}
      </span>

      <div className="card-surface overflow-hidden">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={contentId}
          className="flex w-full items-start justify-between gap-4 p-5 text-left transition-colors hover:bg-surface-elevated/40 sm:p-6"
        >
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-lg font-semibold text-content">{item.role}</h3>
              {item.current && (
                <Badge variant="accent" className="!py-0.5">
                  Current
                </Badge>
              )}
            </div>
            <p className="mt-1 text-sm font-medium text-accent-soft">{item.company}</p>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-content-subtle">
              <span>{item.period}</span>
              <span className="inline-flex items-center gap-1">
                <MapPin size={12} />
                {item.location}
              </span>
            </div>
          </div>
          <ChevronDown
            size={20}
            className={cn(
              'mt-1 shrink-0 text-content-muted transition-transform duration-300',
              open && 'rotate-180 text-accent-soft',
            )}
          />
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id={contentId}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="border-t border-border px-5 pb-6 pt-5 sm:px-6">
                <p className="text-sm leading-relaxed text-content-muted">{item.summary}</p>

                <ul className="mt-4 space-y-2.5">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3 text-sm leading-relaxed text-content-muted">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-gradient" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {item.technologies.map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
