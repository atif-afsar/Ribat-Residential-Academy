import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Sparkles, Trophy, X } from 'lucide-react';

/** Large, eye-catching strip: every result shown is a Gravity Classes result. */
export const GravityBanner: React.FC<{ className?: string }> = ({ className = '' }) => (
  <motion.div
    initial={{ opacity: 0, y: 24, scale: 0.97 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    viewport={{ once: true, amount: 0.5 }}
    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    className={`relative overflow-hidden rounded-[22px] bg-gradient-to-r from-gold via-[#f3dcaa] to-gold p-[2px] ${className}`}
  >
    <div className="relative flex flex-col items-center gap-3 rounded-[20px] bg-emerald-deep px-5 py-5 text-center sm:flex-row sm:justify-between sm:px-8 sm:text-left">
      <div className="flex items-center gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold text-emerald-deep">
          <Trophy className="h-6 w-6" />
        </span>
        <div>
          <p className="text-[12px] font-semibold tracking-[0.16em] text-gold uppercase">Every result on this page</p>
          <p className="font-display text-[22px] leading-tight font-bold text-white sm:text-[30px]">
            Powered by <span className="text-gold">Gravity Classes</span>, Aligarh
          </p>
        </div>
      </div>
      <p className="max-w-[34ch] text-[14px] leading-snug text-white/75 sm:text-[15px]">
        Ribat is Gravity's residential unit — Ribat scholars learn from the{' '}
        <strong className="font-semibold text-white">same faculty &amp; system</strong> behind these ranks.
      </p>
      {/* moving sheen */}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-1/4 -skew-x-[18deg] bg-gradient-to-r from-transparent via-white/15 to-transparent"
        animate={{ x: ['-150%', '520%'] }}
        transition={{ duration: 2.6, repeat: Infinity, repeatDelay: 2.5, ease: 'easeInOut' }}
      />
    </div>
  </motion.div>
);

/**
 * Pop-up shown once when the visitor reaches the results section:
 * "These results are by Gravity Classes".
 */
export const GravityToast: React.FC<{ targetId: string }> = ({ targetId }) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = document.getElementById(targetId);
    if (!el) return;
    let shown = false;
    let hide = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !shown) {
          shown = true;
          setShow(true);
          hide = window.setTimeout(() => setShow(false), 7000);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(hide);
    };
  }, [targetId]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          role="status"
          initial={{ opacity: 0, y: -30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          className="fixed inset-x-3 top-[80px] z-[60] mx-auto flex max-w-[460px] items-center gap-3 rounded-[18px] bg-white p-3 pr-2 shadow-[0_24px_50px_-18px_rgba(6,42,28,0.6)] ring-2 ring-gold sm:p-4"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald text-gold">
            <Sparkles className="h-5 w-5" />
          </span>
          <p className="flex-1 text-[14px] leading-snug text-ink sm:text-[15px]">
            <strong className="block font-display text-[16px] font-bold text-emerald sm:text-[17px]">
              All these results are by Gravity Classes
            </strong>
            The same faculty now teaches at Ribat Residential Academy.
          </p>
          <button
            type="button"
            onClick={() => setShow(false)}
            aria-label="Dismiss"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted hover:bg-page hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
