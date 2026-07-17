import { useScrollProgress } from '@/hooks/useScrollProgress';

/** Fixed top progress bar reflecting page scroll position. */
export function ScrollProgress() {
  const progress = useScrollProgress();

  return (
    <div
      className="fixed inset-x-0 top-0 z-[60] h-0.5 bg-transparent"
      role="progressbar"
      aria-label="Page scroll progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress * 100)}
    >
      <div
        className="h-full origin-left bg-accent-gradient"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}
