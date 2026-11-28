import React, { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, Bell, Gamepad2, HeartHandshake, MessageCircle, Play, Video } from 'lucide-react';
import { IMG } from '../data/academyData';
import { useMediaQuery } from '../lib/hooks';
import { RevealText } from './ui/RevealText';
import { Tag } from './ui/Tag';
import { Img, smallSrc } from './ui/Img';

const card = 'rounded-[22px] bg-surface p-3 shadow-[0_1px_0_rgba(0,0,0,0.04)]';

function Reveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function CardText({ title, body, cta }: { title: string; body: string; cta?: string }) {
  return (
    <div className="px-2 pt-4 pb-2">
      <h3 className="text-[19px] font-display font-semibold tracking-tight">{title}</h3>
      <p className="mt-1.5 max-w-[46ch] text-[15.5px] leading-relaxed text-muted sm:text-[16px]">{body}</p>
      {cta && (
        <a href="#admissions" className="mt-3 inline-flex items-center gap-1 text-[15px] font-semibold text-ink/70 hover:text-ink">
          {cta} <ArrowUpRight className="h-3 w-3" />
        </a>
      )}
    </div>
  );
}

/** Phone mock where distracting notifications blur away, leaving "0". */
function ZeroPhone() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const notes = [
    { icon: MessageCircle, label: 'Messages' },
    { icon: Video, label: 'Reels' },
    { icon: Gamepad2, label: 'Games' },
    { icon: Bell, label: 'Notifications' },
  ];
  return (
    <div ref={ref} className="relative mx-auto h-[300px] w-[170px] rounded-[30px] bg-ink p-2 shadow-[0_30px_60px_-24px_rgba(0,0,0,0.6)]">
      <div className="relative h-full w-full overflow-hidden rounded-[24px] bg-[#1b1d1c]">
        <div className="absolute top-2 left-1/2 h-4 w-16 -translate-x-1/2 rounded-full bg-ink" />
        <div className="absolute inset-x-2.5 top-10 space-y-2">
          {notes.map(({ icon: Icon, label }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              animate={inView ? { opacity: 0, x: 60, filter: 'blur(8px)' } : {}}
              transition={{ delay: 0.5 + i * 0.25, duration: 0.6 }}
              className="flex items-center gap-2 rounded-xl bg-white/10 px-2.5 py-2 text-[12px] text-white/80"
            >
              <Icon className="h-3.5 w-3.5" /> {label}
            </motion.div>
          ))}
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 1.45, type: 'spring', stiffness: 200, damping: 14 }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center"
        >
          <span className="text-[72px] leading-none font-display font-semibold tracking-tighter text-lime">0</span>
          <span className="mt-1 text-[13px] font-semibold text-white">Mobile use allowed</span>
          <span className="mt-1 px-4 text-[11.5px] leading-snug text-white/50">Phones stay home. Focus stays here.</span>
        </motion.div>
      </div>
    </div>
  );
}

export const FeaturesSection: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const wide = useMediaQuery('(min-width: 768px)');
  const colA = useTransform(scrollYProgress, [0, 1], wide ? [40, -40] : [0, 0]);
  const colB = useTransform(scrollYProgress, [0, 1], wide ? [120, -120] : [0, 0]);

  return (
    <section id="features" className="mx-auto max-w-[1100px] px-4 py-20 sm:px-8 sm:py-28">
      <div className="text-center">
        <p className="eyebrow text-muted">
          Key <span className="text-emerald-soft">features</span>
        </p>
        <RevealText
          className="display mx-auto mt-4 max-w-[20ch] text-[2.2rem] sm:text-5xl lg:text-[3.4rem]"
          segments={['Every day here is\ndesigned ', { text: 'with intention.', className: 'text-ghost' }]}
        />
      </div>

      <div ref={ref} className="mt-14 grid gap-4 md:grid-cols-2 md:gap-5">
        <motion.div style={{ y: colA }} className="space-y-4 md:space-y-5">
          {/* Separate hostel */}
          <Reveal>
            <article className={card}>
              <div className="relative flex h-[230px] items-center justify-center overflow-hidden rounded-[16px] bg-page">
                <span className="absolute top-3 left-3 flex items-center gap-1.5 text-[13px] font-semibold text-ink/70">
                  <Play className="h-3 w-3 fill-current" /> Residential wings
                </span>
                <Tag label="@wardens" tone="sky" className="top-6 right-[22%]" delay={0.5} tilt={6} />
                <motion.img
                    srcSet={`${smallSrc(IMG.campusLife)} 800w, ${IMG.campusLife} 1600w`}
                    sizes="(max-width: 768px) 100vw, 60vw"
                    loading="lazy"
                    decoding="async"
                  src={IMG.campusLife}
                  alt=""
                  className="absolute h-[140px] w-[110px] rounded-[12px] object-cover shadow-lg"
                  initial={{ rotate: 0, x: 0 }}
                  whileInView={{ rotate: -10, x: -34 }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', stiffness: 80, delay: 0.3 }}
                />
                <motion.img
                    srcSet={`${smallSrc(IMG.girls)} 800w, ${IMG.girls} 1600w`}
                    sizes="(max-width: 768px) 100vw, 60vw"
                    loading="lazy"
                    decoding="async"
                  src={IMG.girls}
                  alt="Ribat campus residential block"
                  className="absolute h-[150px] w-[118px] rounded-[12px] object-cover shadow-xl"
                  initial={{ rotate: 0, x: 0 }}
                  whileInView={{ rotate: 8, x: 30 }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', stiffness: 80, delay: 0.4 }}
                />
              </div>
              <CardText
                title="Separate Boys and Girls Hostel"
                body="Dedicated, secure residential blocks with full-time wardens — comfort, modesty and calm study hours."
                cta="Ask about hostels"
              />
            </article>
          </Reveal>

          {/* Tarbiyah */}
          <Reveal delay={0.1}>
            <article className={card}>
              <div className="relative h-[260px] overflow-hidden rounded-[16px]">
                <Img src={IMG.counselling} alt="A mentor speaking with a student and parents" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-deep/60 to-transparent" />
                <span className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[13px] font-semibold">
                  <HeartHandshake className="h-3.5 w-3.5 text-maroon" /> Taleem & Tarbiyah
                </span>
              </div>
              <CardText
                title="Complete care of Tarbiyah & morals mentorship"
                body="Personal mentors who look after integrity, adab, gratitude and resilience — not only marks."
                cta="Meet the approach"
              />
            </article>
          </Reveal>
        </motion.div>

        <motion.div style={{ y: colB }} className="space-y-4 md:space-y-5">
          {/* Separate academics */}
          <Reveal delay={0.15}>
            <article className={card}>
              <div className="relative flex h-[230px] overflow-hidden rounded-[16px] bg-emerald">
                <motion.div
                  className="flex flex-1 flex-col items-center justify-center border-r border-white/15 text-white"
                  initial={{ x: '30%' }}
                  whileInView={{ x: '0%' }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', stiffness: 60, damping: 14, delay: 0.3 }}
                >
                  <span className="text-[44px] leading-none font-display font-semibold tracking-tighter text-lime">B</span>
                  <span className="eyebrow mt-2 text-white/70">Boys' block</span>
                </motion.div>
                <motion.div
                  className="flex flex-1 flex-col items-center justify-center bg-emerald-soft text-white"
                  initial={{ x: '-30%' }}
                  whileInView={{ x: '0%' }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', stiffness: 60, damping: 14, delay: 0.3 }}
                >
                  <span className="text-[44px] leading-none font-display font-semibold tracking-tighter text-gold">G</span>
                  <span className="eyebrow mt-2 text-white/70">Girls' block</span>
                </motion.div>
              </div>
              <CardText
                title="Separate Boys and Girls Academics"
                body="Independent classroom wings and study halls, built to protect focus, discipline and comfort."
              />
            </article>
          </Reveal>

          {/* Zero mobile */}
          <Reveal delay={0.2}>
            <article className={`${card} pb-5`}>
              <div className="flex h-[340px] items-center justify-center rounded-[16px] bg-page">
                <ZeroPhone />
              </div>
              <CardText
                title="0 Mobile Use Allowed"
                body="A strict no-smartphone campus protects sleep, memory and attention — and gives scholars their hours back."
              />
            </article>
          </Reveal>
        </motion.div>
      </div>
    </section>
  );
};
