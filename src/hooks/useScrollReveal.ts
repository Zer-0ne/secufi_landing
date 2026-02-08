import { useRef } from 'react';
import { useInView } from 'framer-motion';

export interface UseScrollRevealOptions {
  /**
   * Only trigger the animation once when the element enters the viewport
   * @default true
   */
  once?: boolean;
  /**
   * Amount of the element that must be visible before triggering
   * Can be a number (0-1) or "some" | "all"
   * @default 0.2
   */
  amount?: number | 'some' | 'all';
  /**
   * Margin around the viewport (in pixels)
   * Can expand or contract the viewport for triggering
   * @default "-100px"
   */
  margin?: string;
}

/**
 * Hook to detect when an element enters the viewport and trigger animations
 *
 * @example
 * ```tsx
 * const { ref, isInView } = useScrollReveal({ once: true, amount: 0.3 });
 *
 * return (
 *   <motion.div
 *     ref={ref}
 *     initial={{ opacity: 0, y: 20 }}
 *     animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
 *   >
 *     Content that fades in on scroll
 *   </motion.div>
 * );
 * ```
 */
export function useScrollReveal(options: UseScrollRevealOptions = {}) {
  const {
    once = true,
    amount = 0.2,
    margin = '-100px',
  } = options;

  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, {
    once,
    amount,
    margin: margin as any, // Type cast needed for Framer Motion margin type
  });

  return { ref, isInView };
}
