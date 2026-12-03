import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Atom,
  BookOpen,
  ClipboardCheck,
  Compass,
  Dna,
  Eye,
  Feather,
  FlaskConical,
  HeartHandshake,
  Moon,
  PhoneOff,
  ShieldCheck,
  Sigma,
} from 'lucide-react';
import { IMG } from '../data/academyData';
import { RevealText } from './ui/RevealText';
import { Img } from './ui/Img';

type Tile = { label: string; src?: string; icon?: React.FC<{ className?: string }>; tone?: string };

const TABS: Record<'Taleem' | 'Tarbiyah', Tile[]> = {
  Taleem: [
    { label: 'Concept classes', src: IMG.foundation },
    { label: 'Daily practice', src: IMG.jeeNeet },
    { label: 'NTA-pattern tests', icon: ClipboardCheck, tone: 'bg-leaf text-white' },
    { label: 'Rank focus', src: IMG.target },
    { label: 'ACN schooling', src: IMG.studyPair },
    { label: 'Library hours', src: IMG.library },
  ],
  Tarbiyah: [
    { label: 'Salah on time', icon: Moon, tone: 'bg-emerald text-gold' },
    { label: 'Morals mentorship', src: IMG.counselling },
    { label: 'Zero mobile', icon: PhoneOff, tone: 'bg-maroon text-white' },
    { label: 'Separate wings', src: IMG.girls },
    { label: 'Adab & character', icon: HeartHandshake, tone: 'bg-cream text-maroon' },
    { label: 'Campus life', src: IMG.campusLife },
  ],
};

const SCATTER = [
  { icon: Feather, x: 20, y: 0 },
  { icon: BookOpen, x: 0, y: 34 },
  { icon: Atom, x: 46, y: 30 },
  { icon: Moon, x: 84, y: 40 },
  { icon: Compass, x: 132, y: 30 },
  { icon: Sigma, x: 10, y: 74 },
  { icon: Dna, x: 56, y: 72 },
  { icon: FlaskConical, x: 104, y: 82 },
  { icon: ShieldCheck, x: 150, y: 66 },
];

export const VisionSection: React.FC = () => {
  const [tab, setTab] = useState<'Taleem' | 'Tarbiyah'>('Tarbiyah');
  const other = tab === 'Taleem' ? 'Tarbiyah' : 'Taleem';

  return (
    <section id="vision" className="mx-auto max-w-[1240px] px-4 py-20 sm:px-8 sm:py-28">
      <div className="grid items-start gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:pt-10">
          <Eye className="h-4 w-4 text-muted" />
          <RevealText
            className="display mt-4 text-[2.2rem] sm:text-[2.8rem]"
            segments={['Our vision:\n', { text: 'Taleem and Tarbiyah.', className: 'text-emerald-soft' }]}
          />
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mt-5 max-w-[40ch] text-[16px] leading-relaxed text-muted sm:text-[17px]"
          >
            Knowledge that is never separated from character. Every lesson, every routine and
            every mentor at Ribat serves both — so scholars leave with a rank and with adab.
          </motion.p>

          {/* scattered line-icons */}
          <div className="relative mt-12 h-[120px] w-[190px]">
            {SCATTER.map(({ icon: Icon, x, y }, i) => (
              <motion.span
                key={i}
                className="absolute"
                style={{ left: x, top: y }}
                initial={{ opacity: 0, scale: 0, rotate: -40 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 300, damping: 14, delay: 0.3 + i * 0.07 }}
              >
                <span
                  className={`${i % 2 ? 'loop-drift-alt' : 'loop-drift'} block`}
                  style={{ animationDuration: `${4 + (i % 3)}s` }}
                >
                  <Icon className="h-6 w-6 text-ink" strokeWidth={1.4} />
                </span>
              </motion.span>
            ))}
          </div>
        </div>

        {/* Folder-tab panel */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="flex items-end justify-between px-1">
            <button
              type="button"
              onClick={() => setTab(other)}
              className="text-[15px] font-medium text-ink/60 transition-colors hover:text-ink"
            >
              {other}
            </button>
            <span className="mb-1 flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-[13px] font-semibold shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-soft" /> {tab}
            </span>
          </div>

          <div className="relative mt-3">
            {/* tab shape */}
            <div className="relative z-10 flex">
              <div className="rounded-t-[18px] bg-ink px-6 pt-3 pb-2 text-[15px] font-medium text-white">
                {tab}
              </div>
              <svg viewBox="0 0 40 40" className="-ml-px h-[38px] w-10 fill-ink" aria-hidden="true">
                <path d="M0 0C14 0 18 8 22 18C26 30 30 40 40 40H0Z" />
              </svg>
            </div>
            <div className="-mt-px rounded-[0_22px_22px_22px] bg-ink p-3 sm:p-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={tab}
                  className="grid grid-cols-2 gap-3 sm:grid-cols-3"
                  initial="hidden"
                  animate="show"
                  exit="hidden"
                  variants={{ show: { transition: { staggerChildren: 0.06 } }, hidden: {} }}
                >
                  {TABS[tab].map((tile) => (
                    <motion.figure
                      key={tile.label}
                      variants={{
                        hidden: { opacity: 0, y: 18, scale: 0.94, filter: 'blur(6px)' },
                        show: { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', transitionEnd: { filter: 'none' } },
                      }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="group relative aspect-[4/5] overflow-hidden rounded-[14px]"
                    >
                      {tile.src ? (
                        <Img sizes="(max-width: 768px) 50vw, 25vw"
                          src={tile.src}
                          alt={tile.label}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                      ) : (
                        <div className={`flex h-full w-full items-center justify-center ${tile.tone}`}>
                          {tile.icon && <tile.icon className="h-12 w-12 transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110" />}
                        </div>
                      )}
                      <figcaption className="absolute bottom-2 left-2 rounded-full bg-white/92 px-2.5 py-1 text-[12.5px] font-semibold text-ink">
                        {tile.label}
                      </figcaption>
                    </motion.figure>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
