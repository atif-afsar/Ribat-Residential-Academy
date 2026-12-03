import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Quote, X } from 'lucide-react';
import { BOARD, FACULTY, type BoardMember, type FacultyMember } from '../data/academyData';
import { setScrollLocked, useMediaQuery } from '../lib/hooks';
import { RevealText } from './ui/RevealText';
import { CountUp } from './ui/CountUp';
import { Img } from './ui/Img';

const ease = [0.22, 1, 0.36, 1] as const;
const bestAir = Math.min(...FACULTY.map((f) => Number(f.mentorOf.air)));

const STATS = [
  { prefix: '', value: FACULTY.length, label: 'Expert mentors' },
  { prefix: '', value: new Set(FACULTY.map((f) => f.subject)).size, label: 'Subjects · PCMB' },
  { prefix: 'AIR ', value: bestAir, label: 'Best rank mentored' },
];

const SUBJECT_TONE: Record<FacultyMember['subject'], string> = {
  Physics: 'bg-emerald text-gold',
  Chemistry: 'bg-maroon text-white',
  Biology: 'bg-[#5d8a1e] text-white',
  Mathematics: 'bg-ink text-gold',
};

function AirChips({ results, light }: { results: NonNullable<BoardMember['results']>; light?: boolean }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {results.map((r) => (
        <span
          key={r.year}
          className={`rounded-full px-2.5 py-1 text-[12.5px] font-semibold ${
            light ? 'bg-emerald/[0.07] text-emerald' : 'bg-gold/15 text-gold'
          }`}
        >
          AIR {r.air} <span className="font-medium opacity-70">· {r.year}</span>
        </span>
      ))}
    </div>
  );
}

function BoardCard({ m, index, onOpen }: { m: BoardMember; index: number; onOpen: () => void }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1, delay: index * 0.12, ease }}
      className="group flex flex-col overflow-hidden rounded-[28px] bg-surface shadow-[0_30px_60px_-36px_rgba(11,61,42,0.45)] ring-1 ring-black/[0.04]"
    >
      <button type="button" onClick={onOpen} className="relative block text-left" aria-label={`Open profile of ${m.name}`}>
        <div className="relative aspect-[4/5] overflow-hidden bg-soft">
          <motion.div
            className="h-full w-full"
            initial={{ scale: 1.15 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, ease }}
          >
            <Img
              src={m.photo}
              alt={m.name}
              sizes="(max-width: 1024px) 90vw, 400px"
              className="h-full w-full object-cover object-top transition-transform duration-[1.2s] group-hover:scale-[1.05]"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-emerald-deep via-emerald-deep/25 to-transparent" />
          <span className="absolute top-4 left-4 rounded-full bg-white/95 px-3 py-1.5 text-[12px] font-semibold text-emerald">
            Board of Directors
          </span>
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
            <h3 className="font-display text-[26px] leading-tight font-semibold tracking-tight text-white sm:text-[28px]">
              {m.name}
            </h3>
            <p className="mt-1.5 text-[14.5px] font-medium text-gold">{m.title}</p>
          </div>
        </div>
      </button>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-[15px] leading-relaxed text-muted">{m.current}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {m.stats.map((s) => (
            <span key={s.label} className="rounded-2xl bg-page px-3.5 py-2.5">
              <span className="block font-display text-[19px] leading-none font-semibold text-emerald">{s.value}</span>
              <span className="mt-1 block text-[12px] text-muted">{s.label}</span>
            </span>
          ))}
        </div>
        {m.results && (
          <div className="mt-4">
            <p className="mb-2 text-[12px] font-semibold tracking-[0.12em] text-muted uppercase">NEET results mentored</p>
            <AirChips results={m.results} light />
          </div>
        )}
        <button
          type="button"
          onClick={onOpen}
          className="mt-auto inline-flex items-center gap-1.5 self-start pt-5 text-[15px] font-semibold text-emerald transition-colors hover:text-maroon"
        >
          View full profile <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </motion.article>
  );
}

function ProfileDialog({ m, onClose }: { m: BoardMember; onClose: () => void }) {
  const isSm = useMediaQuery('(min-width: 640px)');
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    setScrollLocked(true);
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      setScrollLocked(false);
      prev?.focus();
    };
  }, [onClose]);

  return (
    <motion.div className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center sm:p-6" initial="hidden" animate="show" exit="hidden">
      <motion.div
        className="absolute inset-0 bg-emerald-deep/70 backdrop-blur-sm"
        variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
        transition={{ duration: 0.3 }}
        onClick={onClose}
      />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby={`profile-${m.id}`}
        data-lenis-prevent
        variants={
          isSm
            ? { hidden: { opacity: 0, y: 30, scale: 0.97 }, show: { opacity: 1, y: 0, scale: 1 } }
            : { hidden: { y: '100%' }, show: { y: 0 } }
        }
        transition={{ duration: 0.45, ease }}
        className="relative max-h-[90vh] w-full overflow-y-auto overscroll-contain rounded-t-[28px] bg-page sm:max-w-[960px] sm:rounded-[28px]"
      >
        <div className="sticky top-0 z-20 h-0">
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close profile"
            className="absolute top-3 right-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-ink shadow-md backdrop-blur transition-colors hover:bg-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="grid sm:grid-cols-[minmax(0,340px)_1fr]">
          <div className="relative aspect-[4/4] overflow-hidden sm:sticky sm:top-0 sm:aspect-auto sm:h-full sm:max-h-[90vh]">
            <Img src={m.photo} alt={m.name} eager sizes="(max-width: 640px) 100vw, 340px" className="h-full w-full object-cover object-top" />
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-deep/80 via-transparent to-transparent sm:hidden" />
            <div className="absolute inset-x-0 bottom-0 p-5 sm:hidden">
              <p className="text-[12px] font-semibold tracking-[0.12em] text-gold uppercase">Board of Directors</p>
              <h3 className="mt-1 font-display text-[28px] leading-tight font-semibold text-white">{m.name}</h3>
            </div>
          </div>

          <div className="p-5 pt-6 sm:p-8 sm:pt-8">
            <div className="hidden sm:block">
              <p className="text-[12px] font-semibold tracking-[0.12em] text-emerald-soft uppercase">Board of Directors</p>
              <h3 id={`profile-${m.id}`} className="mt-2 font-display text-[34px] leading-tight font-semibold tracking-tight">
                {m.name}
              </h3>
            </div>
            <h3 id={isSm ? undefined : `profile-${m.id}`} className="sr-only">
              {m.name}
            </h3>
            <p className="text-[16px] font-semibold text-emerald sm:mt-2">{m.title}</p>
            <p className="mt-1 text-[15px] text-muted">{m.current}</p>
            <p className="mt-5 text-[16px] leading-relaxed text-ink/80">{m.summary}</p>

            <div className="mt-5 flex flex-wrap gap-2">
              {m.stats.map((s) => (
                <span key={s.label} className="rounded-2xl bg-surface px-4 py-3">
                  <span className="block font-display text-[22px] leading-none font-semibold text-emerald">{s.value}</span>
                  <span className="mt-1 block text-[12.5px] text-muted">{s.label}</span>
                </span>
              ))}
            </div>

            {m.results && (
              <div className="mt-6 rounded-[20px] bg-emerald p-4 sm:p-5">
                <p className="text-[12px] font-semibold tracking-[0.12em] text-gold uppercase">NEET results mentored</p>
                <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {m.results.map((r) => (
                    <div key={r.year} className="rounded-2xl bg-white/[0.07] px-3 py-3 text-center ring-1 ring-white/10">
                      <span className="block text-[11px] font-semibold text-gold/80">AIR</span>
                      <span className="block font-display text-[26px] leading-none font-semibold text-white">{r.air}</span>
                      <span className="mt-1 block text-[12px] text-white/60">{r.year}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {m.sections.map((sec) => (
              <div key={sec.heading} className="mt-7">
                <h4 className="text-[12px] font-semibold tracking-[0.14em] text-muted uppercase">{sec.heading}</h4>
                <ul className="mt-3 space-y-2.5">
                  {sec.items.map((it, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                      <span>
                        <span className="block text-[15.5px] font-medium text-ink">{it.title}</span>
                        {it.meta && <span className="block text-[13.5px] text-muted">{it.meta}</span>}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {m.vision && (
              <blockquote className="mt-8 rounded-[20px] bg-cream p-5">
                <Quote className="h-5 w-5 text-maroon" />
                <p className="mt-2 font-display text-[18px] leading-snug font-medium text-ink sm:text-[20px]">{m.vision}</p>
                <footer className="mt-2 text-[13px] font-semibold text-muted">Vision</footer>
              </blockquote>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export const FacultySection: React.FC = () => {
  const [open, setOpen] = useState<BoardMember | null>(null);
  const close = useCallback(() => setOpen(null), []);

  return (
    <section id="faculty" className="mx-auto max-w-[1240px] py-20 sm:py-28">
      {/* Section intro */}
      <div className="px-4 sm:px-8">
        <p className="eyebrow text-muted">
          Leadership · <span className="text-emerald-soft">Faculty</span>
        </p>
        <RevealText
          className="display mt-4 text-[2.4rem] sm:text-5xl lg:text-[3.6rem]"
          segments={['Guided by leaders,\n', { text: 'taught by experts.', className: 'text-ghost' }]}
        />
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mt-5 max-w-[50ch] text-[16px] leading-relaxed text-muted sm:text-[17px]"
        >
          A board that brings medicine, engineering and academic leadership together — and the
          Gravity faculty who teach every Ribat scholar.
        </motion.p>
      </div>

      {/* Board of Directors */}
      <div className="mt-14 px-4 sm:px-8">
        <div className="flex items-center gap-4">
          <h3 className="text-[13px] font-semibold tracking-[0.16em] whitespace-nowrap text-emerald uppercase">Board of Directors</h3>
          <motion.span
            className="h-px flex-1 origin-left bg-gradient-to-r from-gold to-transparent"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease }}
          />
        </div>
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {BOARD.map((m, i) => (
            <BoardCard key={m.id} m={m} index={i} onOpen={() => setOpen(m)} />
          ))}
        </div>
      </div>

      {/* Expert faculty */}
      <div className="mt-20 grid gap-6 px-4 sm:px-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <div className="flex items-center gap-4">
            <h3 className="text-[13px] font-semibold tracking-[0.16em] whitespace-nowrap text-emerald uppercase">Expert faculty</h3>
            <motion.span
              className="h-px w-24 origin-left bg-gradient-to-r from-gold to-transparent sm:w-40"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease }}
            />
          </div>
          <p className="mt-3 max-w-[46ch] text-[16px] leading-relaxed text-muted">
            IITians, NITians and senior mentors from Aakash, Allen, Resonance and VMC — the academic
            team behind Ribat's JEE &amp; NEET classrooms.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 + i * 0.1, duration: 0.7, ease }}
              className="rounded-[18px] bg-surface px-3 py-4 text-center sm:px-6 sm:py-5"
            >
              <span className="block font-display text-[28px] leading-none font-semibold tracking-tight text-emerald sm:text-[36px]">
                {s.prefix && <span className="text-[0.6em] text-emerald-soft">{s.prefix}</span>}
                <CountUp value={s.value} />
              </span>
              <span className="mt-2 block text-[12px] leading-tight font-medium text-muted sm:text-[13.5px]">{s.label}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Phones: 2-up · Tablet: 3-up · Desktop: 4-up (Physics, Chemistry, Biology, Maths) */}
      <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-7 px-4 sm:grid-cols-3 sm:gap-x-4 sm:px-8 lg:grid-cols-4 lg:gap-x-6">
        {FACULTY.map((f, i) => (
          <motion.figure
            key={f.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, delay: (i % 4) * 0.07, ease }}
            className="group min-w-0"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-[18px] bg-white ring-1 ring-black/[0.04] transition-shadow duration-500 group-hover:shadow-[0_24px_40px_-20px_rgba(11,61,42,0.45)]">
              <Img
                src={f.photo}
                alt={`${f.name}, ${f.subject} faculty at Ribat Residential Academy`}
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 280px"
                className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.05]"
              />
              <span className={`absolute bottom-2 left-2 rounded-full px-2.5 py-1 text-[11.5px] font-semibold sm:text-[12px] ${SUBJECT_TONE[f.subject]}`}>
                {f.subject}
              </span>
            </div>
            <figcaption className="mt-3 px-0.5">
              <span className="block font-display text-[16px] font-semibold tracking-tight sm:text-[17px]">{f.name}</span>
              {f.former && <span className="mt-0.5 block text-[13px] leading-snug text-muted sm:text-[13.5px]">{f.former}</span>}
              <span className="mt-1.5 block text-[13px] leading-snug text-ink/80 sm:text-[13.5px]">
                Mentor of <strong className="font-semibold text-maroon">AIR {f.mentorOf.air}</strong> in {f.mentorOf.exam}
              </span>
            </figcaption>
          </motion.figure>
        ))}
      </div>

      <AnimatePresence>{open && <ProfileDialog key={open.id} m={open} onClose={close} />}</AnimatePresence>
    </section>
  );
};
