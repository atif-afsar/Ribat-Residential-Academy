import React from 'react';
import { motion } from 'motion/react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { IMG } from '../data/academyData';
import { RevealText } from './ui/RevealText';
import { Tag } from './ui/Tag';
import { Img } from './ui/Img';

const STACK = [
  { src: IMG.foundation, label: 'ACN International School' },
  { src: IMG.studyPair, label: 'Concept classes' },
  { src: IMG.jeeNeet, label: 'Daily practice' },
  { src: IMG.library, label: 'Library hours' },
  { src: IMG.target, label: 'Self-study' },
];

export const SchoolingSection: React.FC = () => (
  <section id="schooling" className="relative mx-auto max-w-[1240px] px-4 py-20 sm:px-8 sm:py-28">
    <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.15fr]">
      <div>
        <p className="eyebrow text-muted">Schooling · ACN International School</p>
        <RevealText
          className="display mt-4 text-[2.4rem] sm:text-5xl lg:text-[3.6rem]"
          segments={[
            'Schooling, coaching,\n',
            { text: '& character under', className: 'text-maroon' },
            '\none residential roof.',
          ]}
        />
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-6 max-w-[38ch] text-[16px] leading-relaxed text-muted sm:text-[17px]"
        >
          Board classes at ACN International School and Gravity's JEE / NEET preparation run on
          one calendar. No daily commute, no clashing timetables — one team looking after every
          scholar.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-7 flex items-center gap-5"
        >
          <a href="#programs" className="rounded-full bg-ink px-5 py-2.5 text-[15px] font-medium text-white transition-colors hover:bg-emerald">
            Explore programs
          </a>
          <a href="#vision" className="text-[15px] font-medium text-ink/70 hover:text-ink">
            Our vision
          </a>
        </motion.div>
      </div>

      {/* Cascading stack */}
      <div className="relative h-[360px] sm:h-[460px]">
        <Tag label="@Gravity" tone="maroon" className="top-[4%] left-[30%]" delay={0.9} />
        <Tag label="@ACN" tone="ink" className="top-[34%] right-[2%]" delay={1.1} tilt={6} />
        {STACK.map((card, i) => (
          <motion.figure
            key={card.src}
            className="group absolute w-[46%] overflow-hidden rounded-[16px] bg-soft shadow-[0_24px_50px_-20px_rgba(0,0,0,0.45)] ring-1 ring-black/5"
            style={{ left: `${i * 13.5}%`, top: `${8 + i * 11}%`, zIndex: i }}
            initial={{ x: `${-i * 30}%`, y: `${-i * 24}%`, rotate: -8, opacity: 0 }}
            whileInView={{ x: '0%', y: '0%', rotate: i % 2 ? 2 : -2, opacity: 1 }}
            whileHover={{ y: '-6%', rotate: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ type: 'spring', stiffness: 70, damping: 15, delay: 0.15 + i * 0.09 }}
          >
            <Img sizes="(max-width: 768px) 50vw, 30vw" src={card.src} alt={card.label} className="aspect-[4/3] w-full object-cover" />
            <figcaption className="absolute bottom-2 left-2 rounded-full bg-white/95 px-2.5 py-1 text-[12.5px] font-semibold">
              {card.label}
            </figcaption>
          </motion.figure>
        ))}
        <div className="absolute top-[30%] -right-1 hidden flex-col gap-1 text-faint lg:flex">
          <ChevronUp className="h-4 w-4" />
          <ChevronDown className="h-4 w-4" />
        </div>
      </div>
    </div>
  </section>
);
