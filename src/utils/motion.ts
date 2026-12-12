import type { Transition, Variants } from 'motion/react';

export const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

export const DURATION = {
  fast: 0.18,
  base: 0.36,
  slow: 0.58,
} as const;

export const editorialTransition: Transition = {
  duration: DURATION.base,
  ease: EASE_EDITORIAL,
};

export const fastTransition: Transition = {
  duration: DURATION.fast,
  ease: EASE_EDITORIAL,
};

export const viewportOnce = {
  once: true,
  amount: 0.14,
} as const;

export const fadeSlideUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.slow, ease: EASE_EDITORIAL },
  },
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.04,
    },
  },
};

export const routePageVariants: Variants = {
  initial: { opacity: 0, y: 12 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.32, ease: EASE_EDITORIAL },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.2, ease: EASE_EDITORIAL },
  },
};
