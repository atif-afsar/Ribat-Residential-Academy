import React from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'motion/react';
import { Award, Quote, Sparkles } from 'lucide-react';
import {
  GRAVITY_RESULTS,
  JEE_ADV_ACHIEVERS,
  JEE_ADV_TOP,
  LEGACY_JEE,
  LEGACY_NEET,
  NEET_ACHIEVERS,
  NEET_MORE,
  STAR_ACHIEVEMENTS,
  TOPPERS_2026,
  jeeAdvPhoto,
  type GravityResult,
  type JeeAdvAchiever,
  type LegacyYear,
  type Topper,
} from '../data/academyData';
import { RevealText } from './ui/RevealText';
import { useMediaQuery } from '../lib/hooks';
import { CountUp } from './ui/CountUp';
import { Img } from './ui/Img';
import { GravityBanner, GravityToast } from './GravityHighlight';

const ease = [0.22, 1, 0.36, 1] as const;

const HIGHLIGHTS = [
  { prefix: 'AIR ', value: 3, decimals: 0, suffix: '', label: 'Best JEE Advanced rank' },
  { prefix: '', value: 715, decimals: 0, suffix: '/720', label: 'Highest NEET marks' },
  { prefix: '', value: 99.67, decimals: 2, suffix: '', label: 'Top JEE Main percentile' },
];

/** Result colours: medium-dark green (was light lime), red JEE banner, deep green NEET banner. */
const LEAF = '#2d7a4f';
const JEE_RED = '#ed1c24';
const NEET_GREEN = '#0b5130';

/** Circular achiever photo, rendered from the brochure at full resolution. */
function AchieverPhoto({ src, alt, size, className = '' }: { src: string; alt: string; size: number; className?: string }) {
  return (
    <img
      src={src}
      alt={alt}
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      draggable={false}
      className={`aspect-square w-full rounded-full object-cover ${className}`}
    />
  );
}

function FadeUp({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.8, delay, ease }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Banner({ children, color }: { children: React.ReactNode; color: string }) {
  return (
    <h3
      className="rounded-full px-5 py-2.5 text-center font-display text-[17px] font-bold tracking-wide text-white uppercase sm:text-[22px]"
      style={{ background: color }}
    >
      {children}
    </h3>
  );
}

function TopperCard({ t, index }: { t: Topper; index: number }) {
  const lime = t.tone === 'lime';
  return (
    <FadeUp delay={(index % 2) * 0.1} className="h-full">
      <article className="flex h-full flex-col overflow-hidden rounded-[24px] bg-white text-ink shadow-[0_40px_70px_-40px_rgba(0,0,0,0.7)] sm:flex-row lg:flex-col">
        <div
          className="flex items-center gap-4 p-5 sm:w-[46%] sm:shrink-0 lg:w-auto lg:justify-center lg:gap-8"
          style={{ background: lime ? LEAF : NEET_GREEN }}
        >
          <div className="w-[104px] shrink-0 sm:w-[118px]">
            <AchieverPhoto src={t.photo} alt={`${t.name}, ${t.exam} — ${t.score} ${t.scoreLabel.toLowerCase()}`} size={456} />
          </div>
          <div className="min-w-0 text-center">
            <p className="text-[13px] font-bold tracking-wide text-white uppercase">{t.scoreLabel}</p>
            <p
              className="font-display text-[30px] leading-none font-extrabold tracking-tight sm:text-[34px]"
              style={{ color: '#f8c51c' }}
            >
              {t.score}
            </p>
            {t.rank && <p className="mt-1 font-display text-[22px] leading-none font-extrabold text-white">{t.rank}</p>}
            <p className={`mt-2 inline-block px-2 py-0.5 text-[12.5px] font-bold uppercase bg-white text-[#0b5130]`}>
              {t.name}
            </p>
            <p className={`mt-1.5 text-[11.5px] font-semibold text-white/85`}>Roll No. {t.roll}</p>
          </div>
        </div>
        <blockquote className="relative m-3 flex-1 rounded-[16px] border-2 border-dotted border-[#0b5130]/35 p-4 sm:p-5">
          <Quote className="h-5 w-5 text-maroon" aria-hidden="true" />
          <p className="mt-2 text-[14.5px] leading-relaxed text-ink/80">{t.quote}</p>
          <footer className="mt-3 text-[13px] font-semibold text-emerald">
            — {t.name}, {t.exam}
          </footer>
        </blockquote>
      </article>
    </FadeUp>
  );
}

function AirLabel({ a, big }: { a: JeeAdvAchiever; big?: boolean }) {
  return (
    <p className="flex items-baseline justify-center gap-1 whitespace-nowrap">
      <span className={`font-display font-extrabold text-ink ${big ? 'text-[15px] sm:text-[24px]' : 'text-[12px] sm:text-[14px]'}`}>AIR -</span>
      <span
        className={`font-display leading-none font-extrabold ${big ? 'text-[30px] sm:text-[48px]' : 'text-[21px] sm:text-[26px]'}`}
        style={{ color: JEE_RED }}
      >
        {a.rank}
      </span>
      {a.star && <span className="self-start text-[11px] font-bold text-ink">*</span>}
    </p>
  );
}

function JeeAdvancedPanel() {
  return (
    <FadeUp>
      <Banner color={JEE_RED}>JEE Advanced achievers</Banner>
      <ul className="mx-auto mt-6 grid max-w-[640px] grid-cols-3 gap-3 sm:gap-8">
        {JEE_ADV_TOP.map((a) => (
          <li key={a.rank} className="text-center">
            <AirLabel a={a} big />
            <div className="mx-auto mt-2 w-full max-w-[150px]">
              <AchieverPhoto src={jeeAdvPhoto(a.rank)} alt={`${a.name} — JEE Advanced AIR ${a.rank}`} size={253} />
            </div>
            <p className="mt-2 text-[12px] font-extrabold tracking-wide uppercase sm:text-[14px]">{a.name}</p>
          </li>
        ))}
      </ul>
      <ul className="mt-8 grid grid-cols-3 gap-x-3 gap-y-6 sm:grid-cols-4 sm:gap-x-5 md:grid-cols-6">
        {JEE_ADV_ACHIEVERS.map((a) => (
          <li key={a.rank} className="relative text-center">
            {a.note && (
              <p className="absolute inset-x-0 -top-3 text-[9.5px] leading-none font-semibold text-ink/60 uppercase">({a.note})</p>
            )}
            <AirLabel a={a} />
            <div className="mx-auto mt-2 w-full max-w-[128px]">
              <AchieverPhoto src={jeeAdvPhoto(a.rank)} alt={`JEE Advanced AIR ${a.rank} achiever`} size={292} />
            </div>
          </li>
        ))}
      </ul>
    </FadeUp>
  );
}

function NeetPanel() {
  return (
    <FadeUp>
      <Banner color={NEET_GREEN}>NEET achievers</Banner>
      <ul className="mt-7 grid grid-cols-3 gap-x-3 gap-y-6 sm:grid-cols-4 sm:gap-x-6">
        {NEET_ACHIEVERS.map((n) => (
          <li key={n.photo} className="text-center">
            <p className="font-display text-[12px] font-extrabold text-ink uppercase sm:text-[16px]">Marks</p>
            <p className="font-display text-[19px] leading-none font-extrabold sm:text-[28px]" style={{ color: JEE_RED }}>
              {n.marks}/720
            </p>
            <div className="mx-auto mt-2 w-full max-w-[180px]">
              <AchieverPhoto src={n.photo} alt={`NEET achiever — ${n.marks}/720 marks`} size={496} />
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-center text-[12px] font-semibold tracking-[0.14em] text-muted uppercase">More NEET selections</p>
      <ul className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-7 sm:gap-5">
        {NEET_MORE.map((src, i) => (
          <li key={src} className="mx-auto w-full max-w-[96px]">
            <AchieverPhoto src={src} alt={`NEET selection ${i + 1}`} size={252} />
          </li>
        ))}
      </ul>
    </FadeUp>
  );
}

function LegacyCard({ title, years, accent }: { title: string; years: LegacyYear[]; accent: string }) {
  return (
    <FadeUp className="rounded-[24px] bg-white p-4 text-ink sm:p-6">
      <h3 className="inline-block rounded-full px-4 py-1.5 font-display text-[16px] font-bold text-white sm:text-[18px]" style={{ background: accent }}>
        {title}
      </h3>
      <div className="mt-4 space-y-3">
        {years.map((y) => (
          <div key={y.year} className="rounded-[16px]" style={{ boxShadow: `inset 0 0 0 1.5px ${LEAF}` }}>
            <p className="-mt-px inline-block rounded-br-[12px] rounded-tl-[15px] px-3 py-1 text-[13px] font-bold text-white" style={{ background: LEAF }}>
              {title.includes('NEET') ? `NEET (UG) ${y.year}` : `JEE (Mains + Adv.) ${y.year}`}
            </p>
            <ul className="grid gap-x-5 gap-y-1.5 px-4 pt-2 pb-3.5 sm:grid-cols-2">
              {y.items.map((it) => (
                <li key={it} className="flex gap-2 text-[13.5px] leading-snug font-medium text-ink/85">
                  <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: JEE_RED }} />
                  {it}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </FadeUp>
  );
}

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
          <p className="eyebrow text-gold">Results · <span className="rounded-full bg-gold px-2 py-0.5 text-emerald-deep">Gravity Classes</span></p>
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
          Ribat is a residential unit of <strong className="font-semibold text-gold">Gravity Classes</strong>. These
          scholars achieved their ranks with <strong className="font-semibold text-gold">Gravity</strong> — the same
          faculty and system behind Ribat's JEE &amp; NEET preparation.
        </motion.p>
      </div>

      <GravityBanner className="mt-10" />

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

      {/* 2026 toppers in their own words */}
      <div className="mt-16 sm:mt-20">
        <p className="eyebrow text-gold">2026 toppers · Gravity Classes · in their own words</p>
        <h3 className="mt-3 font-display text-[26px] leading-tight font-semibold tracking-tight sm:text-[34px]">
          JEE Main &amp; NEET 2026
        </h3>
        <div className="mt-7 grid gap-5 lg:grid-cols-2">
          {TOPPERS_2026.map((t, i) => (
            <TopperCard key={t.id} t={t} index={i} />
          ))}
        </div>
      </div>

      {/* Brochure achiever boards — every result, nothing hidden */}
      <div className="mt-16 space-y-14 rounded-[28px] bg-white px-3 py-7 text-ink sm:mt-20 sm:px-8 sm:py-10">
        <JeeAdvancedPanel />
        <NeetPanel />
      </div>

      {/* Year-wise legacy */}
      <div className="mt-16 sm:mt-20">
        <p className="eyebrow text-gold">Legacy of Ribat</p>
        <h3 className="mt-3 font-display text-[26px] leading-tight font-semibold tracking-tight sm:text-[34px]">
          Year after year, in JEE &amp; NEET
        </h3>
        <div className="mt-7 grid gap-5 lg:grid-cols-2">
          <LegacyCard title="Legacy in JEE" years={LEGACY_JEE} accent={JEE_RED} />
          <LegacyCard title="Legacy in NEET" years={LEGACY_NEET} accent={NEET_GREEN} />
        </div>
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
        Results of Gravity Classes, Aligarh — Ribat is its residential unit · as published in the Ribat
        Residential Academy brochure
      </p>
    </div>
    <GravityToast targetId="results" />
  </section>
);
