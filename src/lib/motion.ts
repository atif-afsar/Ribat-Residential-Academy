import { transform, useTransform, type MotionValue } from 'motion/react';

/**
 * Scroll → value mapping that always runs on the JS thread.
 * Motion 12 hands opacity mapped directly from scrollYProgress to the
 * browser's ScrollTimeline, which mis-maps for section-targeted scrolls
 * (values snap back). A function transformer opts out of that path.
 */
export function useScrollMap(value: MotionValue<number>, input: number[], output: number[]) {
  const fn = transform(input, output);
  return useTransform(value, (v) => fn(v));
}
