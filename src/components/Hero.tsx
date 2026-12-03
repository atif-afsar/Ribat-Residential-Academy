import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useScrollMap } from '../lib/motion';
import { IMG } from '../data/academyData';
import { useMediaQuery } from '../lib/hooks';
import { useIntroReady } from '../lib/loader';
import { RevealText } from './ui/RevealText';
import { Tag } from './ui/Tag';
import { Img } from './ui/Img';
import { HeroVerse } from './KnowledgeVerses';

const CARDS = [
  { src: IMG.library, label: 'Library hours' },
  { src: IMG.foundation, label: '9th – 12th' },
  { src: IMG.jeeNeet, label: '11th – 12th' },
  { src: IMG.aspire, label: 'Future doctors & engineers' },
  { src: IMG.studyPair, label: 'Taleem & Tarbiyah' },
  { src: IMG.target, label: '12th passed' },
  { src: IMG.girls, label: "Girls' wing" },
];

const MID = (CARDS.length - 1) / 2;

export const Hero: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const isSm = useMediaQuery('(min-width: 640px)');
  const ready = useIntroReady();
  const spread = isSm ? 84 : 40;

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const fanY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const fanScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const headY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const headOpacity = useScrollMap(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28"
    >
      <motion.div style={{ y: headY, opacity: headOpacity }} className="relative z-10 px-4 text-center">
        <RevealText
          as="h1"
          immediate
          delay={0.2}
          className="display mx-auto text-[2.3rem] sm:text-6xl lg:text-[4.6rem]"
          segments={[
            { text: 'Ribat Residential Academy\n', className: 'text-[0.36em] font-semibold tracking-[0.02em] text-emerald-soft' },
            "India's best residential\nprogram for ",
            { text: 'JEE & NEET.', className: 'text-emerald-soft' },
          ]}
        />
      </motion.div>

      {/* Fanned card stack */}
      <motion.div
        style={{ y: fanY, scale: fanScale }}
        className="relative mx-auto mt-10 h-[250px] w-full max-w-[900px] sm:mt-14 sm:h-[300px]"
      >
        <Tag label="@NEET" tone="sky" className="top-[-6px] left-[6%] sm:left-[14%]" delay={1.5} immediate />
        <Tag label="@JEE" tone="emerald" className="top-[4px] right-[6%] sm:right-[14%]" delay={1.7} tilt={7} immediate />
        <Tag label="#Tarbiyah" tone="maroon" className="bottom-[-4px] left-[14%] sm:left-[22%]" delay={1.9} tilt={5} immediate />

        <div className="absolute top-1/2 left-1/2">
          {CARDS.map((card, i) => {
            const d = i - MID;
            return (
              <motion.figure
                key={card.src}
                className="group absolute h-[168px] w-[128px] -translate-x-1/2 -translate-y-1/2 cursor-pointer overflow-hidden rounded-[14px] bg-soft shadow-[0_18px_40px_-14px_rgba(0,0,0,0.45)] ring-1 ring-black/5 sm:h-[230px] sm:w-[180px] sm:rounded-[18px]"
                style={{ zIndex: 20 - Math.abs(d) * 2, transformPerspective: 900 }}
                initial={{ x: 0, y: 140, rotate: -18, rotateY: 0, opacity: d === 0 ? 1 : 0, scale: 0.86 }}
                animate={ready ? {
                  x: d * spread,
                  y: Math.abs(d) * 8,
                  rotate: d * 3.2,
                  rotateY: d * -6,
                  opacity: 1,
                  scale: d === 0 ? 1.14 : 1 - Math.abs(d) * 0.03,
                } : undefined}
                whileHover={{ y: Math.abs(d) * 8 - 22, scale: d === 0 ? 1.18 : 1.05, zIndex: 40 }}
                transition={{
                  type: 'spring',
                  stiffness: 90,
                  damping: 16,
                  delay: 0.55 + Math.abs(d) * 0.09,
                }}
              >
                <Img sizes="240px" eager={Math.abs(d) <= 1} src={card.src} alt={`Ribat Residential Academy, Aligarh — ${card.label}`} className="h-full w-full object-cover" />
                <figcaption className={`absolute inset-x-2 bottom-2 translate-y-2 rounded-full bg-white/95 px-2.5 py-1 text-center text-[11.5px] leading-tight font-semibold transition-all duration-300 sm:text-[12.5px] ${d === 0 ? 'translate-y-0 opacity-100' : 'opacity-0 group-hover:translate-y-0 group-hover:opacity-100'}`}>
                  {card.label}
                </figcaption>
              </motion.figure>
            );
          })}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16, filter: 'blur(8px)' }}
        animate={ready ? { opacity: 1, y: 0, filter: 'blur(0px)', transitionEnd: { filter: 'none' } } : undefined}
        transition={{ duration: 0.9, delay: 1.25, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mt-12 px-4 text-center sm:mt-16"
      >
        <p className="mx-auto max-w-[44ch] text-[16px] leading-relaxed text-muted sm:text-[18px]">
          Ribat Residential Academy — a residential unit of{' '}
          <strong className="rounded-md bg-emerald px-1.5 py-0.5 font-semibold whitespace-nowrap text-gold">Gravity Classes</strong>. Focused 4, 2 and 1-year
          programs, schooling at ACN International School, and a campus built on Taleem and
          Tarbiyah.
        </p>
        <div className="mt-6 flex items-center justify-center gap-5">
          <a
            href="#admissions"
            className="rounded-full bg-ink px-6 py-2.5 text-[15px] font-medium text-white transition-colors hover:bg-emerald"
          >
            Apply for admission
          </a>
          <a href="#programs" className="text-[15px] font-medium text-ink/70 underline-offset-4 hover:text-ink hover:underline">
            View programs
          </a>
        </div>
        <HeroVerse className="mt-10" />
      </motion.div>
    </section>
  );
};
