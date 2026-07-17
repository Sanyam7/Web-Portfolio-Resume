import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  /** When true, adds a subtle lift + accent glow on hover. */
  interactive?: boolean;
  className?: string;
}

/** Surface card with optional interactive hover state. */
export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ children, interactive = false, className, ...rest }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'card-surface p-6 shadow-card transition-all duration-300',
          interactive &&
            'hover:-translate-y-1 hover:border-accent/40 hover:shadow-glow-soft',
          className,
        )}
        {...rest}
      >
        {children}
      </div>
    );
  },
);

Card.displayName = 'Card';
