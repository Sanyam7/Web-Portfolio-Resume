import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery';

interface RotatingTextProps {
  words: string[];
  className?: string;
}

/** Typewriter-style rotating text used for the hero's role line. */
export function RotatingText({ words, className }: RotatingTextProps) {
  const reducedMotion = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setText(words[0]);
      return;
    }

    const current = words[index % words.length];
    const atFullWord = text === current;
    const atEmpty = text === '';

    let delay = deleting ? 45 : 90;
    if (atFullWord && !deleting) delay = 1600; // pause on complete word
    if (atEmpty && deleting) delay = 300;

    const timeout = setTimeout(() => {
      if (!deleting && atFullWord) {
        setDeleting(true);
      } else if (deleting && atEmpty) {
        setDeleting(false);
        setIndex((i) => (i + 1) % words.length);
      } else {
        setText((prev) =>
          deleting ? current.slice(0, prev.length - 1) : current.slice(0, prev.length + 1),
        );
      }
    }, delay);

    return () => clearTimeout(timeout);
  }, [text, deleting, index, words, reducedMotion]);

  return (
    <span className={className}>
      {text}
      <span className="ml-0.5 inline-block h-[1em] w-0.5 -translate-y-[2px] animate-pulse bg-accent align-middle" />
    </span>
  );
}
