import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/utils/cn';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
  icon?: ReactNode;
  iconPosition?: 'left' | 'right';
}

const base =
  'group relative inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all duration-300 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50';

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-accent-gradient text-white shadow-glow-soft hover:shadow-glow hover:-translate-y-0.5 active:translate-y-0',
  secondary:
    'border border-border-strong bg-surface/60 text-content hover:border-accent/50 hover:bg-surface-elevated hover:-translate-y-0.5',
  ghost: 'text-content-muted hover:bg-surface/60 hover:text-content',
};

const sizes: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-7 text-base',
};

function Content({ icon, iconPosition = 'left', children }: Pick<BaseProps, 'icon' | 'iconPosition' | 'children'>) {
  return (
    <>
      {icon && iconPosition === 'left' && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === 'right' && <span className="shrink-0">{icon}</span>}
    </>
  );
}

type ButtonAsButton = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { as?: 'button' };
type ButtonAsAnchor = BaseProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & { as: 'a' };

type ButtonProps = ButtonAsButton | ButtonAsAnchor;

/** Polymorphic button — renders a <button> or an <a> with shared styling. */
export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  (props, ref) => {
    const {
      variant = 'primary',
      size = 'md',
      className,
      children,
      icon,
      iconPosition,
      ...rest
    } = props;

    const classes = cn(base, variants[variant], sizes[size], className);

    if (props.as === 'a') {
      const { as: _as, ...anchorRest } = rest as ButtonAsAnchor;
      void _as;
      return (
        <a ref={ref as React.Ref<HTMLAnchorElement>} className={classes} {...anchorRest}>
          <Content icon={icon} iconPosition={iconPosition}>
            {children}
          </Content>
        </a>
      );
    }

    const { as: _as, ...buttonRest } = rest as ButtonAsButton;
    void _as;
    return (
      <button ref={ref as React.Ref<HTMLButtonElement>} className={classes} {...buttonRest}>
        <Content icon={icon} iconPosition={iconPosition}>
          {children}
        </Content>
      </button>
    );
  },
);

Button.displayName = 'Button';
