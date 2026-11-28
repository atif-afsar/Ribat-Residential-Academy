import React, { useEffect, useRef, useState } from 'react';
import { animate, motion, useMotionValue, useTransform } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { DAILY_RHYTHM, type RhythmSlot } from '../data/academyData';
import { RevealText } from './ui/RevealText';

const STARS = Array.from({ length: 28 }, (_, i) => ({
  x: (i * 37) % 100,
  y: (i * 53) % 70,
  s: i % 3 === 0 ? 2 : 1,
}));

function Sky({ slot }: { slot: RhythmSlot }) {
  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: slot.gradient }}>
      {slot.stars &&
        STARS.map((st, i) => (
          <span
            key={i}
            className="loop-twinkle absolute rounded-full bg-white"
            style={
              {
                left: `${st.x}%`,
                top: `${st.y}%`,
                width: st.s,
                height: st.s,
                animationDelay: `${i * 0.13}s`,
                animationDuration: `${2 + (i % 4)}s`,
              } as React.CSSProperties
            }
          />
        ))}
      <div
        className="loop-breathe absolute h-16 w-16 rounded-full"
        style={{
          left: slot.orb.x,
          top: slot.orb.y,
          background: slot.orb.color,
          boxShadow: `0 0 60px 20px ${slot.orb.color}66`,
        }}
      >
        {slot.orb.moon && (
          <span className="absolute top-[-6px] left-[14px] h-16 w-16 rounded-full bg-[#0b1a33]" />
        )}
      </div>
      {/* minaret skyline */}
      <svg viewBox="0 0 200 60" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[26%] w-full fill-black/25" aria-hidden="true">
        <path d="M0 60V44h30V30c0-6 6-10 10-14 4 4 10 8 10 14v14h20V8l3-6 3 6v36h24V34c0-10 10-16 20-22 10 6 20 12 20 22v10h18V24l3-5 3 5v20h36v16Z" />
      </svg>
      <span className="eyebrow absolute top-3 left-3 rounded-full bg-black/35 px-2 py-1 text-[11px]! text-white">
        {slot.time}
      </span>
      <span className="absolute right-3 bottom-3 text-[22px] font-display font-semibold tracking-tight text-white drop-shadow">
        {slot.prayer}
      </span>
    </div>
  );
}

export const RhythmSection: React.FC = () => {
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const [maxDrag, setMaxDrag] = useState(0);
  const maxRef = useRef(0);
  const barX = useTransform(x, (v) => {
    const p = maxRef.current ? Math.min(1, Math.max(0, -v / maxRef.current)) : 0;
    return `${p * 300}%`;
  });

  useEffect(() => {
    const measure = () => {
      if (!viewport.current || !track.current) return;
      const m = Math.max(0, track.current.scrollWidth - viewport.current.clientWidth);
      maxRef.current = m;
      setMaxDrag(m);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  const nudge = (dir: number) => {
    const cardW = (track.current?.firstElementChild as HTMLElement | null)?.offsetWidth ?? 260;
    const next = Math.min(0, Math.max(-maxDrag, x.get() - dir * (cardW + 16)));
    animate(x, next, { type: 'spring', stiffness: 160, damping: 26 });
  };

  return (
    <section id="rhythm" className="mx-auto max-w-[1240px] px-4 py-20 sm:px-8 sm:py-28">
      <div className="grid gap-10 lg:grid-cols-[300px_1fr]">
        <div className="flex flex-col">
          <p className="eyebrow text-muted">
            Salah <span className="text-maroon">integrated</span> timetable
          </p>
          <RevealText
            className="display mt-4 text-[2.2rem] sm:text-[2.8rem]"
            segments={['A day built\n', { text: 'around Salah.', className: 'text-ghost' }]}
          />
          <p className="mt-4 max-w-[34ch] text-[16px] leading-relaxed text-muted sm:text-[17px]">
            Classes, self-study, meals and rest are arranged around the five daily prayers —
            discipline that grounds, not drains.
          </p>
          <div className="mt-8 flex gap-1.5 lg:mt-auto">
            <button
              type="button"
              aria-label="Previous"
              onClick={() => nudge(-1)}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-surface text-ink shadow-sm transition-transform hover:scale-110"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next"
              onClick={() => nudge(1)}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-surface text-ink shadow-sm transition-transform hover:scale-110"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="min-w-0">
          <div className="mb-5 flex justify-end">
            <a
              href="#admissions"
              className="rounded-full bg-maroon px-4 py-1.5 text-[14px] font-semibold text-white transition-colors hover:bg-maroon-deep"
            >
              Ask for the timetable
            </a>
          </div>
          <div ref={viewport} data-lenis-prevent-horizontal className="overflow-hidden overscroll-auto!">
            <motion.div
              ref={track}
              drag="x"
              dragConstraints={{ left: -maxDrag, right: 0 }}
              dragElastic={0.08}
              style={{ x }}
              className="flex cursor-grab gap-4 active:cursor-grabbing"
            >
              {DAILY_RHYTHM.map((slot, i) => (
                <motion.figure
                  key={slot.id}
                  initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
                  whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)', transitionEnd: { filter: 'none' } }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="w-[72vw] max-w-[280px] shrink-0 select-none sm:w-[250px]"
                >
                  <div className="aspect-square overflow-hidden rounded-[16px] shadow-[0_18px_36px_-18px_rgba(0,0,0,0.45)]">
                    <Sky slot={slot} />
                  </div>
                  <figcaption className="mt-3 text-[15px] font-medium">{slot.title}</figcaption>
                </motion.figure>
              ))}
            </motion.div>
          </div>
          <div className="mt-8 h-[2px] w-full max-w-[320px] overflow-hidden bg-line">
            <motion.div style={{ x: barX }} className="h-full w-1/4 bg-ink" />
          </div>
        </div>
      </div>
    </section>
  );
};
