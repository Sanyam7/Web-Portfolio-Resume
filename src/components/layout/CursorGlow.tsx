import { useEffect, useState } from 'react';
import { usePrefersReducedMotion, useMediaQuery } from '@/hooks/useMediaQuery';

/**
 * Subtle radial glow that follows the pointer. Disabled for touch devices
 * and when the user prefers reduced motion.
 */
export function CursorGlow() {
  const reducedMotion = usePrefersReducedMotion();
  const isFinePointer = useMediaQuery('(pointer: fine)');
  const [pos, setPos] = useState({ x: -400, y: -400 });

  useEffect(() => {
    if (reducedMotion || !isFinePointer) return;
    let frame = 0;
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setPos({ x: e.clientX, y: e.clientY }));
    };
    window.addEventListener('mousemove', onMove);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('mousemove', onMove);
    };
  }, [reducedMotion, isFinePointer]);

  if (reducedMotion || !isFinePointer) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[5] transition-opacity duration-300"
      style={{
        background: `radial-gradient(240px circle at ${pos.x}px ${pos.y}px, rgb(var(--accent) / 0.08), transparent 70%)`,
      }}
    />
  );
}
