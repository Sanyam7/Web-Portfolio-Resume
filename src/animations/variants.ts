import type { Variants } from 'framer-motion';

/** Shared easing curve — a calm, premium "ease-out expo" cubic-bezier. */
export const easeOutExpo: [number, number, number, number] = [0.16, 1, 0.3, 1];

/** Fade + rise, used for most on-scroll reveals. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: easeOutExpo },
  },
};

/** Simple opacity fade. */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6, ease: easeOutExpo } },
};

/** Scale-in for cards and badges. */
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: easeOutExpo },
  },
};

/** Slide in from the left. */
export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -32 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: easeOutExpo } },
};

/**
 * Parent container that staggers its children. Combine with `fadeUp`/`scaleIn`
 * on the children for an orchestrated reveal.
 */
export const staggerContainer = (stagger = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: stagger, delayChildren },
  },
});

/** Standard viewport config so reveals fire once, slightly before fully in view. */
export const viewportOnce = { once: true, amount: 0.2 } as const;
