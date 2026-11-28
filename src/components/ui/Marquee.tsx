import React, { useEffect, useRef, useState } from 'react';

interface MarqueeProps {
  children: React.ReactNode;
  duration?: number;
  reverse?: boolean;
  className?: string;
  mask?: boolean;
}

/** Seamless infinite marquee — content is duplicated and shifted by -50%. */
export const Marquee: React.FC<MarqueeProps> = ({
  children,
  duration = 40,
  reverse = false,
  className = '',
  mask = true,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: '100px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
  <div ref={ref} className={`overflow-hidden ${mask ? 'marquee-mask' : ''} ${visible ? '' : 'marquee-paused'} ${className}`}>
    <div
      className={`flex w-max ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'}`}
      style={{ '--marquee-duration': `${duration}s` } as React.CSSProperties}
    >
      <div className="flex shrink-0 items-center">{children}</div>
      <div className="flex shrink-0 items-center" aria-hidden="true">
        {children}
      </div>
    </div>
  </div>
  );
};
