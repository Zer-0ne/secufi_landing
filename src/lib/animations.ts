import { Variants } from 'framer-motion';

/**
 * Animation duration tokens
 * Use these for consistent timing across the application
 */
export const duration = {
  instant: 0.1,
  fast: 0.2,
  normal: 0.3,
  slow: 0.5,
  slower: 0.8,
} as const;

/**
 * Spring physics presets
 * These create natural, organic motion using spring physics
 */
export const spring = {
  // Quick and snappy - for small UI elements
  snappy: {
    type: 'spring' as const,
    stiffness: 500,
    damping: 30,
  },
  // Bouncy - for playful interactions
  bouncy: {
    type: 'spring' as const,
    stiffness: 400,
    damping: 25,
  },
  // Gentle - for smooth, calm animations
  gentle: {
    type: 'spring' as const,
    stiffness: 200,
    damping: 20,
  },
  // Slow and smooth - for large elements
  molasses: {
    type: 'spring' as const,
    stiffness: 100,
    damping: 30,
  },
} as const;

/**
 * Easing curve presets
 * Use these for non-spring animations
 */
export const easing = {
  // Ease out - decelerating motion
  easeOut: [0.16, 1, 0.3, 1],
  // Ease in out - smooth start and end
  easeInOut: [0.65, 0, 0.35, 1],
  // Anticipate - slight back movement before forward
  anticipate: [0.68, -0.55, 0.265, 1.55],
} as const;

/**
 * Stagger delay presets
 * Use these for sequential animations of multiple elements
 */
export const stagger = {
  fast: 0.05,
  normal: 0.1,
  slow: 0.15,
} as const;

/**
 * Common animation variants
 */

// Fade up - element fades in while moving up
export const fadeUp: Variants = {
  initial: {
    opacity: 0,
    y: 20,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: spring.gentle,
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: { duration: duration.fast },
  },
};

// Fade down - element fades in while moving down
export const fadeDown: Variants = {
  initial: {
    opacity: 0,
    y: -20,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: spring.gentle,
  },
  exit: {
    opacity: 0,
    y: 20,
    transition: { duration: duration.fast },
  },
};

// Fade in - simple fade without movement
export const fadeIn: Variants = {
  initial: {
    opacity: 0,
  },
  animate: {
    opacity: 1,
    transition: { duration: duration.normal },
  },
  exit: {
    opacity: 0,
    transition: { duration: duration.fast },
  },
};

// Scale up - element grows from center
export const scaleUp: Variants = {
  initial: {
    opacity: 0,
    scale: 0.9,
  },
  animate: {
    opacity: 1,
    scale: 1,
    transition: spring.bouncy,
  },
  exit: {
    opacity: 0,
    scale: 0.9,
    transition: { duration: duration.fast },
  },
};

// Slide in from left
export const slideInLeft: Variants = {
  initial: {
    opacity: 0,
    x: -50,
  },
  animate: {
    opacity: 1,
    x: 0,
    transition: spring.gentle,
  },
  exit: {
    opacity: 0,
    x: 50,
    transition: { duration: duration.fast },
  },
};

// Slide in from right
export const slideInRight: Variants = {
  initial: {
    opacity: 0,
    x: 50,
  },
  animate: {
    opacity: 1,
    x: 0,
    transition: spring.gentle,
  },
  exit: {
    opacity: 0,
    x: -50,
    transition: { duration: duration.fast },
  },
};

// Staggered container - for animating children in sequence
export const staggerContainer: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: stagger.normal,
    },
  },
  exit: {
    transition: {
      staggerChildren: stagger.fast,
      staggerDirection: -1,
    },
  },
};

// Fast stagger container
export const staggerContainerFast: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: stagger.fast,
    },
  },
};

// Slow stagger container
export const staggerContainerSlow: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: stagger.slow,
    },
  },
};

/**
 * Scroll-linked animation helper
 * Creates a transition that responds to scroll progress
 */
export const scrollTransition = (
  scrollProgress: number,
  inputRange: number[],
  outputRange: number[]
): number => {
  // Simple linear interpolation
  for (let i = 0; i < inputRange.length - 1; i++) {
    if (scrollProgress >= inputRange[i] && scrollProgress <= inputRange[i + 1]) {
      const progress =
        (scrollProgress - inputRange[i]) / (inputRange[i + 1] - inputRange[i]);
      return outputRange[i] + progress * (outputRange[i + 1] - outputRange[i]);
    }
  }
  return outputRange[outputRange.length - 1];
};

/**
 * Hover animation presets
 */
export const hoverLift = {
  scale: 1.02,
  y: -4,
  transition: spring.snappy,
};

export const hoverGlow = {
  boxShadow: '0 0 40px rgba(13, 148, 136, 0.3)',
  transition: { duration: duration.normal },
};

export const hoverScale = {
  scale: 1.05,
  transition: spring.bouncy,
};

/**
 * Tap animation presets
 */
export const tapScale = {
  scale: 0.98,
};

export const tapPress = {
  scale: 0.95,
};
