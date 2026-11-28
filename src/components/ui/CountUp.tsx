import React, { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'motion/react';

/** Number that counts up once when it scrolls into view. */
export const CountUp: React.FC<{ value: number; decimals?: number; className?: string; duration?: number }> = ({
  value,
  decimals = 0,
  className,
  duration = 1.6,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [v, setV] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setV(value);
      return;
    }
    const controls = animate(0, value, { duration, ease: [0.22, 1, 0.36, 1], onUpdate: setV });
    return () => controls.stop();
  }, [inView, value, duration]);

  return (
    <span ref={ref} className={`tabular-nums ${className ?? ''}`} aria-label={value.toFixed(decimals)}>
      {v.toFixed(decimals)}
    </span>
  );
};
