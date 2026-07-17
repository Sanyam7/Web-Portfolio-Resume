import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Target, Lightbulb, Network, CheckCircle2 } from 'lucide-react';
import type { Project } from '@/types';
import { fadeUp } from '@/animations/variants';
import { cn } from '@/utils/cn';
import { Badge } from '@/components/ui/Badge';

const accentRing: Record<Project['accent'], string> = {
  blue: 'from-accent/25',
  cyan: 'from-cyan-glow/25',
};

/** Featured project rendered as a compact, structured case study. */
export function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.article
      variants={fadeUp}
      className="group relative h-full overflow-hidden rounded-2xl border border-border bg-surface/70 p-6 shadow-card backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-glow-soft sm:p-7"
    >
      {/* Accent wash */}
      <div
        className={cn(
          'pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-to-br to-transparent opacity-60 blur-2xl transition-opacity duration-300 group-hover:opacity-100',
          accentRing[project.accent],
        )}
      />

      <div className="relative">
        <header className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-lg font-semibold text-content sm:text-xl">
              {project.name}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-content-muted">{project.tagline}</p>
          </div>
          <div className="flex shrink-0 gap-1.5">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${project.name} source code`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-strong text-content-muted transition-colors hover:border-accent/50 hover:text-accent-soft"
              >
                <Github size={16} />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${project.name} live demo`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-strong text-content-muted transition-colors hover:border-accent/50 hover:text-accent-soft"
              >
                <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        </header>

        {/* Problem / Solution */}
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-bg-secondary/40 p-4">
            <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-content-subtle">
              <Target size={13} /> Problem
            </span>
            <p className="mt-2 text-sm leading-relaxed text-content-muted">{project.problem}</p>
          </div>
          <div className="rounded-xl border border-border bg-bg-secondary/40 p-4">
            <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-content-subtle">
              <Lightbulb size={13} /> Solution
            </span>
            <p className="mt-2 text-sm leading-relaxed text-content-muted">{project.solution}</p>
          </div>
        </div>

        {/* Architecture */}
        <div className="mt-5">
          <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-content-subtle">
            <Network size={13} /> Architecture
          </span>
          <ul className="mt-2.5 space-y-2">
            {project.architecture.map((line) => (
              <li key={line} className="flex gap-2.5 text-sm leading-relaxed text-content-muted">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-gradient" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Outcome */}
        <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-accent/20 bg-accent/5 p-4">
          <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-accent-soft" />
          <p className="text-sm leading-relaxed text-content">{project.outcome}</p>
        </div>

        {/* Tech stack */}
        <div className="mt-5 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <Badge key={tech} variant="outline">
              {tech}
            </Badge>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
