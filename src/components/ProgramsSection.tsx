import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, GraduationCap } from 'lucide-react';
import { PROGRAMS } from '../data/academyData';
import { useMediaQuery } from '../lib/hooks';
import { RevealText } from './ui/RevealText';

interface Props {
  onSelect: (id: string) => void;
}

const TILT = [-5, 0, 5];
const LIFT = [24, 0, 24];

export const ProgramsSection: React.FC<Props> = ({ onSelect }) => {
  const fan = useMediaQuery('(min-width: 640px)');
  return (
  <section id="programs" className="mx-auto max-w-[1240px] px-4 py-20 sm:px-8 sm:py-28">
    <div className="grid gap-12 sm:gap-16">
      <div>
        <GraduationCap className="h-4 w-4 text-muted" />
        <RevealText
          className="display mt-4 text-[2.2rem] sm:text-[2.8rem]"
          segments={['Programs ', { text: 'offered.', className: 'text-ghost' }]}
        />
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mt-4 max-w-[38ch] text-[16px] leading-relaxed text-muted sm:text-[17px]"
        >
          Three pathways, one residential standard. Each program combines JEE / NEET preparation
          by Gravity with hostel life, mentorship and a Salah-integrated day.
        </motion.p>
      </div>

      <div className="mx-auto grid w-full max-w-[1040px] gap-4 sm:grid-cols-3 sm:gap-4 lg:gap-6">
        {PROGRAMS.map((p, i) => {
          const featured = i === 1;
          return (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 80, rotate: 0 }}
              whileInView={{ opacity: 1, y: fan ? LIFT[i] : 0, rotate: fan ? TILT[i] : 0 }}
              whileHover={{ y: (fan ? LIFT[i] : 0) - 10, rotate: 0, scale: 1.02 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ type: 'spring', stiffness: 90, damping: 15, delay: i * 0.12 }}
              className={`relative flex flex-col rounded-[20px] p-5 shadow-[0_24px_50px_-26px_rgba(0,0,0,0.5)] ${
                featured ? 'z-10 bg-emerald text-white sm:-my-4' : 'bg-surface'
              }`}
            >
              <div className="flex items-start justify-between">
                <span className={`text-[14px] font-semibold ${featured ? 'text-white/70' : 'text-muted'}`}>{p.grades}</span>
                {featured && (
                  <span className="rounded-full bg-leaf px-2 py-0.5 text-[11.5px] font-bold text-white">JEE · NEET</span>
                )}
              </div>
              <div className="mt-3 flex items-start">
                <span className="font-display text-[64px] leading-[0.9] font-semibold tracking-tighter">{p.years}</span>
                <span className={`mt-1.5 ml-1 text-[15px] font-semibold ${featured ? 'text-gold' : 'text-muted'}`}>{p.unit}</span>
              </div>
              <p className="mt-3 font-display text-[18px] font-semibold">{p.label}</p>
              <p className={`text-[14px] ${featured ? 'text-white/70' : 'text-muted'}`}>{p.track}</p>
              <ul className={`mt-4 space-y-1.5 border-t pt-4 ${featured ? 'border-white/15' : 'border-line'}`}>
                {p.points.map((pt) => (
                  <li key={pt} className="flex items-center gap-1.5 text-[15px]">
                    <Check className={`h-3.5 w-3.5 shrink-0 ${featured ? 'text-gold' : 'text-emerald-soft'}`} />
                    {pt}
                  </li>
                ))}
              </ul>
              <p className={`mt-4 text-[13.5px] ${featured ? 'text-white/60' : 'text-muted'}`}>{p.note}</p>
              <button
                type="button"
                onClick={() => onSelect(p.id)}
                className={`mt-4 inline-flex items-center justify-center gap-1 rounded-full px-4 py-2 text-[14px] font-semibold transition-colors ${
                  featured ? 'bg-white text-ink hover:bg-leaf hover:text-white' : 'bg-ink text-white hover:bg-emerald'
                }`}
              >
                Apply now <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </motion.article>
          );
        })}
      </div>
    </div>
  </section>
);
};
