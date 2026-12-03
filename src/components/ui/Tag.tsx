import React from 'react';
import { motion } from 'motion/react';
import { useIntroReady } from '../../lib/loader';

type Tone = 'sky' | 'emerald' | 'maroon' | 'ink' | 'lime';

const TONES: Record<Tone, string> = {
  sky: 'bg-sky text-white',
  emerald: 'bg-emerald-soft text-white',
  maroon: 'bg-maroon text-white',
  ink: 'bg-ink text-white',
  lime: 'bg-leaf text-white',
};

const TAILS: Record<Tone, string> = {
  sky: 'border-t-sky',
  emerald: 'border-t-emerald-soft',
  maroon: 'border-t-maroon',
  ink: 'border-t-ink',
  lime: 'border-t-leaf',
};

interface TagProps {
  label: string;
  tone?: Tone;
  className?: string;
  delay?: number;
  tilt?: number;
  immediate?: boolean;
}

/** Floating chat-bubble tag ("@handle" bubbles in the reference). */
export const Tag: React.FC<TagProps> = ({
  label,
  tone = 'sky',
  className = '',
  delay = 0,
  tilt = -6,
  immediate = false,
}) => {
  const introReady = useIntroReady();
  const target = { opacity: 1, scale: 1, rotate: tilt, y: 0 };
  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none absolute z-30 ${className}`}
      initial={{ opacity: 0, scale: 0.4, rotate: tilt - 20, y: 10 }}
      {...(immediate
        ? { animate: introReady ? target : undefined }
        : { whileInView: target, viewport: { once: true, amount: 0.8 } })}
      transition={{ type: 'spring', stiffness: 260, damping: 16, delay }}
    >
      <div className="loop-float relative" style={{ animationDelay: `${delay + 0.6}s` }}>
        <span
          className={`block rounded-full px-3 py-1 text-[13px] font-semibold whitespace-nowrap shadow-[0_6px_18px_-6px_rgba(0,0,0,0.35)] ${TONES[tone]}`}
        >
          {label}
        </span>
        <span
          className={`absolute -bottom-[5px] left-1/2 h-0 w-0 -translate-x-1/2 border-x-[5px] border-t-[6px] border-x-transparent ${TAILS[tone]}`}
        />
      </div>
    </motion.div>
  );
};
