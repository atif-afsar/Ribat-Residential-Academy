import React from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'motion/react';
import { Award, Sparkles } from 'lucide-react';
import { GRAVITY_RESULTS, STAR_ACHIEVEMENTS, type GravityResult } from '../data/academyData';
import { RevealText } from './ui/RevealText';
import { useMediaQuery } from '../lib/hooks';
import { CountUp } from './ui/CountUp';
import { Img } from './ui/Img';

const ease = [0.22, 1, 0.36, 1] as const;

const HIGHLIGHTS = [
  { prefix: 'AIR ', value: 180, decimals: 0, suffix: '', label: 'Best NEET rank' },
  { prefix: '', value: 99.67, decimals: 2, suffix: '', label: 'Top JEE Main percentile' },
  { prefix: '', value: 700, decimals: 0, suffix: '/720', label: 'Highest NEET marks' },
];

function Metric({ m }: { m: GravityResult['metric'] }) {
  const num = 'font-display text-[22px] leading-none font-semibold tracking-tight text-emerald sm:text-[34px]';
  const unit = 'text-[11px] font-semibold text-emerald-soft sm:text-[13px]';
  switch (m.kind) {
    case 'air':
      return (
        <span className="flex items-baseline gap-1">
          <span className={unit}>AIR</span>
          <CountUp value={m.value} className={num} />
        </span>
      );
    case 'percentile':
      return (
        <span className="flex items-baseline gap-1">
          <CountUp value={m.value} decimals={2} className={num} />
          <span className={unit}>%ile</span>
        </span>
      );
    case 'score':
      return (
        <span className="flex items-baseline gap-0.5">
          <CountUp value={m.value} className={num} />
          <span className={unit}>/{m.outOf}</span>
        </span>
      );
    case 'rank':
      return (
        <span className="flex items-baseline gap-1">
          <span className={unit}>Rank</span>
          <CountUp value={m.value} className={num} duration={0.8} />
        </span>
      );
  }
}

/** Card that tilts toward the pointer (mouse only) with a soft moving glare. */
function TiltCard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  // Tilt needs a mouse; on touch screens a plain wrapper avoids permanent 3D GPU layers.
  const canHover = useMediaQuery('(hover: hover) and (pointer: fine)');
  if (!canHover) return <div className={`relative ${className}`}>{children}</div>;
  return <MouseTilt className={className}>{children}</MouseTilt>;
}

function MouseTilt({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const rx = useSpring(0, { stiffness: 180, damping: 18 });
  const ry = useSpring(0, { stiffness: 180, damping: 18 });
  const gx = useMotionValue(50);
  const gy = useMotionValue(30);
  const glareOpacity = useSpring(0, { stiffness: 200, damping: 25 });
  const glare = useMotionTemplate`radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.55), transparent 45%)`;

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    ry.set((px - 0.5) * 12);
    rx.set(-(py - 0.5) * 12);
    gx.set(px * 100);
    gy.set(py * 100);
    glareOpacity.set(1);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
    glareOpacity.set(0);
  };

  return (
    <motion.div
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
      className={`relative will-change-transform ${className}`}
    >
      {children}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 rounded-[24px] mix-blend-soft-light"
        style={{ background: glare, opacity: glareOpacity }}
      />
    </motion.div>
  );
}

function PosterCard({ r, index, className = '' }: { r: GravityResult; index: number; className?: string }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 70, rotateX: 22, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 1, delay: (index % 3) * 0.12, ease }}
      style={{ transformOrigin: '50% 100%' }}
      className={`min-w-0 ${className}`}
    >
      <TiltCard className="group">
        <div className="relative overflow-hidden rounded-[24px] bg-white shadow-[0_40px_70px_-35px_rgba(0,0,0,0.75)] ring-1 ring-black/5 transition-shadow duration-500 group-hover:shadow-[0_50px_80px_-30px_rgba(232,201,143,0.45)]">
          <div className="relative aspect-square bg-white">
            <Img
              src={r.poster}
              alt={`${r.name} — ${r.exam}${r.detail ? `, ${r.detail}` : ''}`}
              sizes="(max-width: 1024px) 50vw, 380px"
              className="h-full w-full object-contain p-1 transition-transform sm:p-2 duration-700 group-hover:scale-[1.03]"
            />
            {/* one-time gold sheen on reveal */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-[18deg] bg-gradient-to-r from-transparent via-[#fff4d6]/80 to-transparent"
              initial={{ x: '-180%' }}
              whileInView={{ x: '420%' }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1.3, delay: 0.55 + (index % 3) * 0.12, ease: 'easeInOut' }}
            />
            {r.star && (
              <span className="absolute top-2 left-2 flex items-center gap-1 rounded-full bg-emerald px-2 py-1 text-[10.5px] font-semibold text-gold shadow-md sm:top-3 sm:left-3 sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-[12px]">
                <Sparkles className="h-3 w-3 sm:h-3.5 sm:w-3.5" /> Star performer
              </span>
            )}
          </div>
          <div className="flex flex-col gap-1.5 border-t border-black/[0.06] px-3 py-3 sm:flex-row sm:items-end sm:justify-between sm:gap-3 sm:px-5 sm:py-4">
            <div className="min-w-0">
              <span className="inline-block rounded-full bg-emerald/[0.08] px-2 py-0.5 text-[11px] font-semibold text-emerald sm:px-2.5 sm:py-1 sm:text-[12px]">
                {r.exam}
              </span>
              <p className="mt-1 truncate text-[12px] text-muted sm:mt-1.5 sm:text-[13.5px]">{r.detail}</p>
            </div>
            <Metric m={r.metric} />
          </div>
        </div>
      </TiltCard>
    </motion.article>
  );
}

/** Centre a lone card on the last row (2 columns below lg, 3 from lg). */
function lastCardClass(i: number, total: number) {
  if (i !== total - 1) return '';
  const cls: string[] = [];
  if (total % 2 === 1) cls.push('col-span-2 mx-auto w-[calc(50%-0.375rem)] sm:w-[calc(50%-0.625rem)]');
  if (total % 3 === 1) cls.push('lg:col-span-1 lg:col-start-2 lg:w-auto');
  else if (total % 2 === 1) cls.push('lg:col-span-1 lg:w-auto');
  return cls.join(' ');
}

export const ResultsSection: React.FC = () => (
  <section id="results" className="relative overflow-hidden bg-emerald py-20 text-white sm:py-28">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="absolute -top-40 left-1/2 h-[520px] w-[1000px] -translate-x-1/2 rounded-full bg-emerald-soft/60 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 h-[420px] w-[420px] rounded-full bg-gold/10 blur-3xl" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
    </div>

    <div className="relative mx-auto max-w-[1240px] px-4 sm:px-8">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <p className="eyebrow text-gold">Results · Gravity</p>
          <RevealText
            className="display mt-4 text-[2.4rem] text-white sm:text-5xl lg:text-[3.6rem]"
            segments={['Ranks that speak\n', { text: 'for themselves.', className: 'text-white/40' }]}
          />
        </div>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="max-w-[40ch] text-[16px] leading-relaxed text-white/70 sm:text-[17px]"
        >
          Ribat is a residential unit of Gravity. These scholars achieved their ranks with
          Gravity — the same faculty and system behind Ribat's JEE &amp; NEET preparation.
        </motion.p>
      </div>

      {/* Highlight figures */}
      <div className="mt-12 grid grid-cols-3 divide-x divide-white/10 rounded-[22px] bg-white/[0.04] ring-1 ring-white/10">
        {HIGHLIGHTS.map((h, i) => (
          <motion.div
            key={h.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 + i * 0.1, duration: 0.7, ease }}
            className="px-2 py-5 text-center sm:px-6 sm:py-7"
          >
            <span className="block font-display text-[24px] leading-none font-semibold tracking-tight text-gold sm:text-[44px]">
              {h.prefix}
              <CountUp value={h.value} decimals={h.decimals} />
              <span className="text-[0.55em] text-gold/70">{h.suffix}</span>
            </span>
            <span className="mt-2 block text-[11.5px] leading-tight text-white/65 sm:text-[14px]">{h.label}</span>
          </motion.div>
        ))}
      </div>

      {/* Posters: swipe row on phones, grid from tablet up */}
      <div className="mt-8 grid grid-cols-2 gap-3 [perspective:1200px] pt-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
        {GRAVITY_RESULTS.map((r, i) => (
          <PosterCard key={r.id} r={r} index={i} className={lastCardClass(i, GRAVITY_RESULTS.length)} />
        ))}
      </div>

      {/* Star performer achievements */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.9, ease }}
        className="mt-10 rounded-[26px] bg-gradient-to-br from-emerald-soft/80 to-emerald-deep p-5 ring-1 ring-gold/25 sm:mt-14 sm:p-7"
      >
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-gold px-3 py-1.5 text-[12px] font-semibold text-emerald-deep">
            <Sparkles className="h-3.5 w-3.5" /> Star performer
          </span>
          <h3 className="font-display text-[22px] font-semibold tracking-tight sm:text-[26px]">
            Samara Firdaus <span className="text-white/50">· multi-olympiad achiever</span>
          </h3>
        </div>
        <ul className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
          {STAR_ACHIEVEMENTS.map((a, i) => (
            <motion.li
              key={a.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.07, duration: 0.6, ease }}
              className="flex items-start gap-3 rounded-2xl bg-white/[0.06] p-3.5 ring-1 ring-white/10"
            >
              <Award className="mt-0.5 h-[18px] w-[18px] shrink-0 text-gold" />
              <span>
                <span className="block text-[14.5px] font-semibold text-white">{a.label}</span>
                <span className="block text-[13px] leading-snug text-white/65">{a.note}</span>
              </span>
            </motion.li>
          ))}
        </ul>
      </motion.div>

      <p className="mt-6 text-center text-[12.5px] text-white/45">
        Results of Gravity Classes, Aligarh · as published at gravityclassesaligarh.com
      </p>
    </div>
  </section>
);
