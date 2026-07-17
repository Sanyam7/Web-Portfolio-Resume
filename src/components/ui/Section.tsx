import type { ReactNode } from 'react';
import { Container } from './Container';
import { cn } from '@/utils/cn';

interface SectionProps {
  id: string;
  children: ReactNode;
  className?: string;
  /** Renders the inner Container automatically; disable for full-bleed sections. */
  contained?: boolean;
  'aria-label'?: string;
}

/**
 * Semantic <section> with a scroll-margin offset so anchored navigation
 * lands below the fixed navbar.
 */
export function Section({
  id,
  children,
  className,
  contained = true,
  'aria-label': ariaLabel,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={cn('scroll-mt-24 py-20 sm:py-28', className)}
    >
      {contained ? <Container>{children}</Container> : children}
    </section>
  );
}
