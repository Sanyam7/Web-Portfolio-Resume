import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

type BadgeVariant = 'default' | 'accent' | 'outline';

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variants: Record<BadgeVariant, string> = {
  default: 'border-border bg-surface-elevated/60 text-content-muted',
  accent: 'border-accent/30 bg-accent/10 text-accent-soft',
  outline: 'border-border-strong bg-transparent text-content-muted',
};

/** Small pill for technologies, tags, and metadata. */
export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-3 py-1 font-mono text-xs font-medium tracking-tight transition-colors',
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
