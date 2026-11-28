import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useScroll, useTransform } from 'motion/react';
import { ChevronLeft, ChevronRight, MoreHorizontal, Play } from 'lucide-react';
import { ACADEMY, IMG } from '../data/academyData';
import { RevealText } from './ui/RevealText';
import { Tag } from './ui/Tag';
import { smallSrc } from './ui/Img';

const SLIDES = [
  { src: IMG.campusLife, caption: 'The campus · Aligarh' },
  { src: IMG.studyPair, caption: 'Learning together' },
  { src: IMG.library, caption: 'The library' },
  { src: IMG.foundation, caption: 'Concept classes' },
];

export const GatewaySection: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], [40, 22]);
  const imgY = useTransform(scrollYProgress, [0, 1], ['-8%', '0%']);

  const go = (step: number) => {
    setDir(step);
    setIndex((i) => (i + step + SLIDES.length) % SLIDES.length);
  };

  const inView = useInView(ref, { amount: 0.2 });
  useEffect(() => {
    if (!inView) return; // autoplay only while visible
    const t = setTimeout(() => go(1), 5200);
    return () => clearTimeout(t);
  }, [index, inView]);

  return (
    <section className="mx-auto max-w-[1240px] px-4 py-16 sm:px-8 sm:py-24">
      <div className="relative">
        <p className="eyebrow text-muted">{ACADEMY.unitLine}</p>
        <RevealText
          className="display mt-4 text-[2.4rem] sm:text-5xl lg:text-[3.6rem]"
          segments={['Gateway to future\n', { text: 'doctors & engineers.', className: 'text-ghost' }]}
        />
        <Tag label="@Aligarh" tone="ink" className="top-[58%] right-[18%] hidden sm:block" delay={0.6} tilt={8} />
      </div>

      <motion.div
        ref={ref}
        style={{ scale, borderRadius: radius }}
        className="relative mt-10 aspect-[4/5] overflow-hidden bg-emerald sm:aspect-[16/7]"
      >
        <AnimatePresence initial={false} custom={dir}>
          <motion.img
                    srcSet={`${smallSrc(SLIDES[index].src)} 800w, ${SLIDES[index].src} 1600w`}
                    sizes="(max-width: 768px) 100vw, 60vw"
                    loading="lazy"
                    decoding="async"
            key={SLIDES[index].src}
            src={SLIDES[index].src}
            alt={SLIDES[index].caption}
            custom={dir}
            style={{ y: imgY }}
            initial={{ opacity: 0, scale: 1.12, x: `${dir * 6}%` }}
            animate={{ opacity: 1, scale: 1.05, x: '0%' }}
            exit={{ opacity: 0, scale: 1, x: `${dir * -6}%` }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 h-[116%] w-full object-cover"
          />
        </AnimatePresence>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-emerald-deep/55 via-transparent to-emerald-deep/10" />

        {/* slide indicators (stacked squares in the reference) */}
        <div className="absolute top-5 left-5 flex flex-col gap-1.5">
          {SLIDES.map((s, i) => (
            <button
              key={s.src}
              type="button"
              aria-label={`Show slide ${i + 1}`}
              onClick={() => {
                setDir(i > index ? 1 : -1);
                setIndex(i);
              }}
              className={`h-5 w-5 rounded-[6px] transition-all duration-500 ${
                i === index ? 'bg-white' : 'bg-ink/70 hover:bg-ink'
              }`}
            />
          ))}
        </div>
        <MoreHorizontal className="absolute top-5 right-5 h-5 w-5 text-white/70" />

        <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3">
          <AnimatePresence mode="wait">
            <motion.span
              key={SLIDES[index].caption}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[14px] font-semibold"
            >
              <Play className="h-3 w-3 fill-current" />
              {SLIDES[index].caption}
            </motion.span>
          </AnimatePresence>
          <div className="flex gap-1.5">
            <button
              type="button"
              aria-label="Previous slide"
              onClick={() => go(-1)}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-ink transition-transform hover:scale-110"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              onClick={() => go(1)}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-ink transition-transform hover:scale-110"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
