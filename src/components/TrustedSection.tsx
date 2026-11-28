import React from 'react';
import { motion } from 'motion/react';
import { BookOpenCheck, Building2, HeartHandshake, Moon, PhoneOff, ShieldCheck, Sparkles } from 'lucide-react';
import { Marquee } from './ui/Marquee';
import { RevealText } from './ui/RevealText';

const MARKS = [
  { icon: Sparkles, label: 'Gravity', sub: 'JEE · NEET' },
  { icon: BookOpenCheck, label: 'ACN International School', sub: '' },
  { icon: Building2, label: 'Separate hostels', sub: '' },
  { icon: PhoneOff, label: 'Zero mobile', sub: '' },
  { icon: Moon, label: 'Salah timetable', sub: '' },
  { icon: HeartHandshake, label: 'Tarbiyah', sub: 'mentorship' },
  { icon: ShieldCheck, label: 'Separate academics', sub: '' },
];

export const TrustedSection: React.FC = () => (
  <section className="mx-auto max-w-[1240px] px-4 py-12 sm:px-8 sm:py-16">
    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
      <div>
        <RevealText
          className="display text-[1.9rem] sm:text-[2.4rem]"
          segments={['Built on what ', { text: 'matters.', className: 'text-ghost' }]}
        />
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-2 max-w-[52ch] text-[16px] text-muted"
        >
          A proven coaching lineage, a real school, and non-negotiable standards for how
          scholars live.
        </motion.p>
      </div>
    </div>

    <Marquee duration={38} className="mt-10">
      {MARKS.map(({ icon: Icon, label, sub }) => (
        <div
          key={label}
          className="mx-6 flex items-center gap-2 text-ink/45 transition-colors hover:text-ink sm:mx-10"
        >
          <Icon className="h-5 w-5" strokeWidth={1.75} />
          <span className="text-[17px] font-display font-semibold tracking-tight whitespace-nowrap">{label}</span>
          {sub && <span className="eyebrow text-[11px]! whitespace-nowrap">{sub}</span>}
        </div>
      ))}
    </Marquee>
  </section>
);
