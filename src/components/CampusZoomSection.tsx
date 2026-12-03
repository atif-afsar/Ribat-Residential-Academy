import React, { useLayoutEffect, useRef } from 'react';
import { motion, useMotionValue, useScroll, useTransform, type MotionValue } from 'motion/react';
import { useScrollMap } from '../lib/motion';
import { BookOpen, Building2, Heart, HeartHandshake, MapPin, Moon, PhoneOff, Sparkles } from 'lucide-react';
import { IMG } from '../data/academyData';
import { useMediaQuery } from '../lib/hooks';
import { Img, smallSrc } from './ui/Img';

type Tile = { src?: string; icon?: React.FC<{ className?: string }>; tone?: string; label?: string };

const AROUND: Tile[] = [
  { src: IMG.library },
  { icon: Moon, tone: 'bg-emerald text-gold', label: 'Salah' },
  { src: IMG.foundation },
  { icon: PhoneOff, tone: 'bg-leaf text-white', label: '0 mobile' },
  { src: IMG.girls },
  { src: IMG.target },
  { icon: Building2, tone: 'bg-cream text-maroon', label: 'Hostels' },
  { src: IMG.jeeNeet },
  { icon: BookOpen, tone: 'bg-maroon text-white', label: 'Taleem' },
  { src: IMG.counselling },
  { icon: HeartHandshake, tone: 'bg-gold text-emerald', label: 'Tarbiyah' },
  { src: IMG.campusLife },
  { icon: Sparkles, tone: 'bg-ink text-gold', label: 'Gravity' },
  { src: IMG.library },
];

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function OuterTile({ tile, dist, progress }: { tile: Tile; dist: number; progress: MotionValue<number> }) {
  const start = 0.22 + dist * 0.06;
  const opacity = useScrollMap(progress, [start, start + 0.22], [0, 1]);
  const scale = useTransform(progress, [start, start + 0.25], [0.6, 1]);
  const y = useTransform(progress, [start, start + 0.25], [40, 0]);
  return (
    <motion.div
      style={{ opacity, scale, y }}
      className="relative h-full w-full overflow-hidden rounded-[14px] shadow-[0_14px_30px_-16px_rgba(0,0,0,0.45)] sm:rounded-[18px]"
    >
      {tile.src ? (
        <Img sizes="240px" src={tile.src} alt="Students at Ribat Residential Academy campus, Aligarh" className="h-full w-full object-cover" />
      ) : (
        <div className={`flex h-full w-full flex-col items-center justify-center gap-2 ${tile.tone}`}>
          {tile.icon && <tile.icon className="h-[32%] w-[32%]" />}
          <span className="text-[12px] font-semibold sm:text-[13px]">{tile.label}</span>
        </div>
      )}
    </motion.div>
  );
}

export const CampusZoomSection: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);
  const isSm = useMediaQuery('(min-width: 640px)');
  const cols = isSm ? 5 : 3;
  const total = cols * 3;
  const centerIdx = Math.floor(total / 2);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const stageRef = useRef<HTMLDivElement>(null);
  // Insets (px) of the centre grid cell inside the full-screen stage
  const inset = { t: useMotionValue(0), r: useMotionValue(0), b: useMotionValue(0), l: useMotionValue(0) };

  useLayoutEffect(() => {
    const measure = () => {
      const stage = stageRef.current?.getBoundingClientRect();
      const cell = centerRef.current?.getBoundingClientRect();
      if (!stage || !cell || !cell.width) return;
      inset.t.set(cell.top - stage.top);
      inset.l.set(cell.left - stage.left);
      inset.r.set(stage.right - cell.right);
      inset.b.set(stage.bottom - cell.bottom);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (stageRef.current) ro.observe(stageRef.current);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSm]);

  // Full-bleed image closes in (crisp clip-path window, no bitmap scaling)
  const clipPath = useTransform(() => {
    const t = easeInOut(clamp01(scrollYProgress.get() / 0.55));
    return `inset(${inset.t.get() * t}px ${inset.r.get() * t}px ${inset.b.get() * t}px ${inset.l.get() * t}px round ${18 * t}px)`;
  });
  const introOpacity = useScrollMap(scrollYProgress, [0.02, 0.2], [1, 0]);
  const introY = useTransform(scrollYProgress, [0, 0.2], [0, -30]);
  const labelOpacity = useScrollMap(scrollYProgress, [0.55, 0.7], [0, 1]);
  const labelY = useTransform(scrollYProgress, [0.55, 0.7], [16, 0]);
  const imgScale = useTransform(scrollYProgress, [0, 0.6], [1.08, 1]);

  const gridWidth = isSm ? 'min(980px, 92vw, calc((100vh - 120px) * 1.33))' : 'min(92vw, calc((100vh - 120px) * 0.8))';
  const cx = centerIdx % cols;
  const cy = Math.floor(centerIdx / cols);

  let k = 0;
  return (
    <section ref={ref} className="relative h-[160vh] sm:h-[280vh]" aria-label="Life on campus">
      <div ref={stageRef} className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        <div className="grid gap-3 sm:gap-4" style={{ width: gridWidth, gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
          {Array.from({ length: total }, (_, i) => {
            if (i === centerIdx) {
              return (
                <div key="center" ref={centerRef} className="relative z-20 aspect-[4/5]">
                  <motion.div
                    style={{ opacity: labelOpacity, y: labelY }}
                    className="absolute inset-x-1.5 bottom-1.5 z-30 flex items-center gap-1.5 rounded-[10px] bg-white/95 p-1.5 sm:inset-x-2 sm:bottom-2 sm:p-2"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-emerald text-gold">
                      <MapPin className="h-3.5 w-3.5" />
                    </span>
                    <span className="min-w-0 leading-tight">
                      <span className="block truncate text-[12px] font-semibold sm:text-[13px]">Ribat campus</span>
                      <span className="block truncate text-[11px] text-muted">Now in Aligarh</span>
                    </span>
                    <Heart className="ml-auto hidden h-3.5 w-3.5 shrink-0 fill-maroon text-maroon sm:block" />
                  </motion.div>
                </div>
              );
            }
            const tile = AROUND[k++ % AROUND.length];
            const dist = Math.abs((i % cols) - cx) + Math.abs(Math.floor(i / cols) - cy);
            return (
              <div key={i} className="aspect-[4/5]">
                <OuterTile tile={tile} dist={dist} progress={scrollYProgress} />
              </div>
            );
          })}
        </div>

        <motion.div style={{ clipPath }} className="pointer-events-none absolute inset-0 z-10 bg-emerald">
          <motion.img
                    srcSet={`${smallSrc(IMG.campusLife)} 800w, ${IMG.campusLife} 1600w`}
                    sizes="(max-width: 768px) 100vw, 60vw"
                    loading="lazy"
                    decoding="async"
            src={IMG.campusLife}
            alt="Ribat Residential Academy campus, Aligarh"
            style={{ scale: imgScale }}
            className="h-full w-full object-cover"
          />
        </motion.div>

        {/* Intro copy shown while the image is full-bleed */}
        <motion.div
          style={{ opacity: introOpacity, y: introY }}
          className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center bg-gradient-to-b from-emerald-deep/30 via-emerald-deep/40 to-emerald-deep/70 px-4 text-center text-white"
        >
          <p className="eyebrow text-white/80">Life on campus</p>
          <h2 className="display mt-4 max-w-[14ch] text-[2.4rem] sm:text-6xl">One campus. Two separate wings.</h2>
        </motion.div>
      </div>
    </section>
  );
};
