import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import {
  Atom,
  BookOpen,
  Calculator,
  Compass,
  Dna,
  FlaskConical,
  GraduationCap,
  HeartPulse,
  Magnet,
  Moon,
  Sigma,
  Stethoscope,
} from 'lucide-react';
import { IMG } from '../data/academyData';
import { useMediaQuery } from '../lib/hooks';
import { Marquee } from './ui/Marquee';
import { Img } from './ui/Img';

const PHRASES: { text: string; img?: string }[] = [
  { text: 'Taleem and Tarbiyah', img: IMG.library },
  { text: "India's best residential program for JEE & NEET", img: IMG.foundation },
  { text: 'A residential unit of Gravity', img: IMG.campusLife },
  { text: 'Schooling at ACN International School', img: IMG.studyPair },
];

const DROP = [Atom, Stethoscope, Sigma, Moon, Dna, Calculator, BookOpen, Magnet, Compass, HeartPulse, FlaskConical, GraduationCap];

export const BandSection: React.FC = () => {
  const area = useRef<HTMLDivElement>(null);
  const inView = useInView(area, { once: true, amount: 0.4 });
  // Dragging only with a mouse: on touch screens it would hijack page scrolling.
  const canDrag = useMediaQuery('(hover: hover) and (pointer: fine)');

  return (
    <section className="mx-auto max-w-[1240px] px-4 py-10 sm:px-8" aria-label="Ribat values">
      <div className="relative overflow-hidden rounded-[26px] bg-leaf text-white">
        <Marquee duration={36} mask={false} className="pt-6 sm:pt-8">
          {PHRASES.map((p) => (
            <span key={p.text} className="flex items-center whitespace-nowrap">
              <span className="text-[2.6rem] font-medium tracking-[-0.04em] sm:text-[4.2rem]">{p.text}</span>
              {p.img && (
                <Img sizes="120px" src={p.img} alt="" className="mx-5 h-10 w-10 rounded-[10px] object-cover sm:mx-7 sm:h-14 sm:w-14" />
              )}
            </span>
          ))}
        </Marquee>

        {/* falling, draggable icons */}
        <div ref={area} className="relative h-[230px] sm:h-[260px]">
          {DROP.map((Icon, i) => {
            const left = 4 + ((i * 41) % 90);
            const rest = 110 + ((i * 29) % 70);
            return (
              <motion.div
                key={i}
                drag={canDrag}
                dragConstraints={area}
                dragElastic={0.2}
                whileDrag={{ scale: 1.2, cursor: 'grabbing' }}
                className="absolute top-0 flex h-11 w-11 items-center justify-center [@media(hover:hover)]:cursor-grab rounded-full bg-white/85 text-ink shadow-sm sm:h-12 sm:w-12"
                style={{ left: `${left}%` }}
                initial={{ y: -320, rotate: 0, opacity: 0 }}
                animate={inView ? { y: rest, rotate: (i % 2 ? 1 : -1) * (40 + i * 12), opacity: 1 } : {}}
                transition={{
                  y: { type: 'spring', stiffness: 120, damping: 9, mass: 1.2, delay: 0.1 + i * 0.09 },
                  rotate: { duration: 1.4, delay: 0.1 + i * 0.09 },
                  opacity: { duration: 0.2, delay: 0.1 + i * 0.09 },
                }}
              >
                <Icon className="h-5 w-5" strokeWidth={1.6} />
              </motion.div>
            );
          })}
          <p className="eyebrow absolute top-6 right-6 hidden text-ink/50 [@media(hover:hover)_and_(pointer:fine)]:block">Drag us around</p>
        </div>
      </div>
    </section>
  );
};
