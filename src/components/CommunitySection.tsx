import React from 'react';
import { motion } from 'motion/react';
import {
  Atom,
  BookOpen,
  Brain,
  Calculator,
  Cpu,
  Dna,
  FlaskConical,
  GraduationCap,
  HeartPulse,
  Leaf,
  Magnet,
  Microscope,
  Moon,
  PenTool,
  Ruler,
  Sigma,
  Stethoscope,
  Sun,
} from 'lucide-react';
import { IMG } from '../data/academyData';
import { Marquee } from './ui/Marquee';
import { RevealText } from './ui/RevealText';
import { Img } from './ui/Img';

type T = { icon?: React.FC<{ className?: string }>; src?: string; tone: string };

const TONES = [
  'bg-emerald text-gold',
  'bg-leaf text-white',
  'bg-maroon text-white',
  'bg-cream text-maroon',
  'bg-ink text-gold',
  'bg-sky text-white',
  'bg-gold text-emerald',
  'bg-surface text-emerald',
];

const ICONS_A = [Atom, Stethoscope, Sigma, Moon, Dna, Calculator, BookOpen, Magnet, HeartPulse];
const ICONS_B = [FlaskConical, Cpu, Microscope, Sun, Brain, Ruler, GraduationCap, PenTool, Leaf];
const PHOTOS = [IMG.foundation, IMG.campusLife, IMG.jeeNeet, IMG.target, IMG.library, IMG.counselling];

function build(icons: typeof ICONS_A, offset: number): T[] {
  const out: T[] = [];
  icons.forEach((icon, i) => {
    out.push({ icon, tone: TONES[(i + offset) % TONES.length] });
    if (i % 3 === 1) out.push({ src: PHOTOS[(i + offset) % PHOTOS.length], tone: '' });
  });
  return out;
}

const ROW_A = build(ICONS_A, 0);
const ROW_B = build(ICONS_B, 3);

function TileRow({ tiles, reverse }: { tiles: T[]; reverse?: boolean }) {
  return (
    <Marquee duration={46} reverse={reverse} mask={false}>
      {tiles.map((t, i) => {
        const wave = Math.sin(i * 0.9) * 18;
        const rot = Math.cos(i * 1.3) * 6;
        const size = i % 4 === 0 ? 'h-[70px] w-[70px] sm:h-[84px] sm:w-[84px]' : 'h-[54px] w-[54px] sm:h-[66px] sm:w-[66px]';
        return (
          <div key={i} className="mx-2.5 sm:mx-4" style={{ transform: `translateY(${wave}px) rotate(${rot}deg)` }}>
            <div
              className={`flex items-center justify-center overflow-hidden rounded-[16px] shadow-[0_12px_24px_-12px_rgba(0,0,0,0.35)] ring-1 ring-black/5 transition-transform duration-300 hover:scale-110 ${size} ${t.tone}`}
            >
              {t.src ? (
                <Img sizes="120px" src={t.src} alt="" className="h-full w-full object-cover" />
              ) : (
                t.icon && <t.icon className="h-[42%] w-[42%]" />
              )}
            </div>
          </div>
        );
      })}
    </Marquee>
  );
}

export const CommunitySection: React.FC = () => (
  <section className="relative overflow-hidden py-16 sm:py-24" aria-label="Community">
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
    >
      <TileRow tiles={ROW_A} />
    </motion.div>

    <div className="relative z-10 px-4 py-16 text-center sm:py-20">
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 260, damping: 15 }}
        className="mx-auto mb-4 flex h-6 w-6 items-center justify-center"
      >
        <GraduationCap className="h-5 w-5 text-muted" />
      </motion.div>
      <RevealText
        className="display mx-auto max-w-[16ch] text-[2.2rem] sm:text-5xl lg:text-[3.4rem]"
        segments={['Your child will find\ntheir place ', { text: 'among us.', className: 'text-ghost' }]}
      />
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="mx-auto mt-4 max-w-[42ch] text-[16px] leading-relaxed text-muted sm:text-[17px]"
      >
        Future doctors and engineers living, learning and praying together — in separate boys'
        and girls' wings.
      </motion.p>
    </div>

    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1, delay: 0.2 }}
    >
      <TileRow tiles={ROW_B} reverse />
    </motion.div>
  </section>
);
