import React, { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { useScrollMap } from '../lib/motion';
import { Atom, Moon, Stethoscope } from 'lucide-react';
import { IMG } from '../data/academyData';
import { useMediaQuery } from '../lib/hooks';
import { Tag } from './ui/Tag';
import { Img } from './ui/Img';

type Piece =
  | { t: string; cls?: string }
  | { icon: React.ReactNode };

const STATEMENT: Piece[] = [
  { t: 'Whether your child dreams of the' },
  { t: 'white coat', cls: 'text-emerald-soft' },
  { icon: <Stethoscope className="h-[0.8em] w-[0.8em]" /> },
  { t: 'or the engineer’s desk' },
  { icon: <Atom className="h-[0.8em] w-[0.8em]" /> },
  { t: 'Ribat connects them to a world of knowledge' },
  { icon: <Moon className="h-[0.8em] w-[0.8em]" /> },
  { t: 'and character.', cls: 'text-maroon' },
];

const CARDS = [
  { src: IMG.target },
  { src: IMG.foundation },
  { info: true },
  { src: IMG.jeeNeet },
  { src: IMG.library },
  { src: IMG.campusLife },
  { src: IMG.aspireAlt },
];

function Word({
  children,
  progress,
  range,
  className,
}: {
  children: React.ReactNode;
  progress: MotionValue<number>;
  range: [number, number];
  className?: string;
}) {
  const opacity = useScrollMap(progress, range, [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className={`inline-flex items-center ${className ?? ''}`}>
      {children}
    </motion.span>
  );
}

function StackCard({
  i,
  card,
  progress,
  spacing,
}: {
  i: number;
  card: (typeof CARDS)[number];
  progress: MotionValue<number>;
  spacing: number;
}) {
  const n = CARDS.length;
  const d = i - (n - 1) / 2;
  const stackRot = (i % 2 ? 1 : -1) * (4 + i);
  // 0.10 → 0.35: rise in as a stack; 0.45 → 0.85: spread into a diagonal staircase
  const x = useTransform(progress, [0.45, 0.85], [i * 3, d * spacing]);
  const y = useTransform(progress, [0.1, 0.35, 0.45, 0.85], [260, -i * 4, -i * 4, d * spacing * 0.32]);
  const rotate = useTransform(progress, [0.45, 0.85], [stackRot, 0]);
  const opacity = useScrollMap(progress, [0.08, 0.2], [0, 1]);

  return (
    <motion.div
      style={{ x, y, rotate, opacity, zIndex: i }}
      className="absolute h-[150px] w-[118px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[14px] bg-surface shadow-[0_22px_44px_-18px_rgba(0,0,0,0.5)] ring-1 ring-black/5 sm:h-[220px] sm:w-[170px] sm:rounded-[18px]"
    >
      {'info' in card ? (
        <div className="flex h-full flex-col justify-between p-3.5 sm:p-4">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-ink text-white">
            <Moon className="h-3 w-3" />
          </span>
          <div>
            <p className="text-[13px] leading-tight font-semibold sm:text-[15px]">
              Where knowledge
              <br />
              meets character
            </p>
            <p className="mt-1.5 hidden text-[12px] leading-snug text-muted sm:block">
              Taleem and Tarbiyah, lived every day — not taught once a week.
            </p>
          </div>
        </div>
      ) : (
        <Img sizes="240px" src={card.src} alt="Ribat Residential Academy students — JEE & NEET residential program" className="h-full w-full object-cover" />
      )}
    </motion.div>
  );
}

export const StatementSection: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const isSm = useMediaQuery('(min-width: 640px)');
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  const textY = useTransform(scrollYProgress, [0.45, 0.85], ['0%', '-60%']);
  const textOpacity = useScrollMap(scrollYProgress, [0.55, 0.8], [1, 0]);
  const stackY = useTransform(scrollYProgress, [0.45, 0.85], ['0vh', '-16vh']);

  // Spread word highlighting across 0 → 0.42 of the section's scroll
  const total = STATEMENT.reduce((acc, p) => acc + ('t' in p ? p.t.split(' ').length : 1), 0);
  let idx = 0;
  const step = 0.42 / total;

  return (
    <section ref={ref} className="relative h-[180vh] sm:h-[320vh]" aria-label="Our promise">
      <div className="sticky top-0 flex h-screen flex-col items-center overflow-hidden">
        <motion.div
          style={{ y: textY, opacity: textOpacity }}
          className="relative z-20 mt-[16vh] px-4 text-center sm:mt-[18vh]"
        >
          <Tag label="@future_doctor" tone="ink" className="-top-8 left-[4%] sm:left-[12%]" delay={0.3} />
          <Tag label="@future_engineer" tone="sky" className="-top-6 right-[2%] sm:right-[10%]" delay={0.5} tilt={6} />
          <p className="display mx-auto max-w-[22ch] text-[1.75rem] leading-[1.15] sm:text-[2.6rem] lg:text-[3.1rem]">
            {STATEMENT.map((piece, pi) => {
              if ('icon' in piece) {
                const r: [number, number] = [idx * step, (idx + 1) * step];
                idx += 1;
                return (
                  <React.Fragment key={pi}>
                    <Word progress={scrollYProgress} range={r} className="mx-[0.12em] translate-y-[0.08em] align-middle">
                      <span className="inline-flex h-[1em] w-[1em] items-center justify-center rounded-[0.25em] bg-ink text-gold">
                        {piece.icon}
                      </span>
                    </Word>{' '}
                  </React.Fragment>
                );
              }
              return piece.t.split(' ').map((w, wi) => {
                const r: [number, number] = [idx * step, (idx + 1) * step];
                idx += 1;
                return (
                  <React.Fragment key={`${pi}-${wi}`}>
                    <Word progress={scrollYProgress} range={r} className={piece.cls}>
                      {w}
                    </Word>{' '}
                  </React.Fragment>
                );
              });
            })}
          </p>
        </motion.div>

        <motion.div style={{ y: stackY }} className="absolute top-[64%] left-1/2 sm:top-[66%]">
          {CARDS.map((card, i) => (
            <StackCard key={i} i={i} card={card} progress={scrollYProgress} spacing={isSm ? 150 : 38} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};
