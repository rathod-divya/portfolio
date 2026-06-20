import type { Transition, Variants, ViewportOptions } from "framer-motion";

export const easeOut = [0.22, 1, 0.36, 1] as const;

export const pageTransition: Transition = {
  duration: 0.35,
  ease: easeOut,
};

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0 },
};

export const defaultViewport: ViewportOptions = {
  once: true,
  margin: "-60px",
};

export const scrollTransition = (delay = 0): Transition => ({
  duration: 0.5,
  delay,
  ease: easeOut,
});

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
