import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { ArrowUpRight, Phone } from 'lucide-react';
import { CONTACT } from '../data/academyData';
import { useIntroReady } from '../lib/loader';
import { WhatsAppIcon } from './ui/WhatsAppIcon';

const spring = { type: 'spring', stiffness: 380, damping: 30 } as const;

/**
 * Call (left) + WhatsApp (right) floating buttons on every screen.
 * On phones, after the hero, an "Apply now" pill slides in between them,
 * forming one bottom bar; it hides while the admissions form is on screen.
 */
export const ContactDock: React.FC = () => {
  const ready = useIntroReady();
  const [showApply, setShowApply] = useState(false);

  // Past-the-hero check runs in Motion's frame loop (no forced reflow on scroll).
  const pastHero = useRef(false);
  const atForm = useRef(false);
  const sync = () => {
    const next = pastHero.current && !atForm.current;
    setShowApply((prev) => (prev === next ? prev : next));
  };
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, 'change', (y) => {
    const next = y > window.innerHeight * 0.8;
    if (next !== pastHero.current) {
      pastHero.current = next;
      sync();
    }
  });

  useEffect(() => {
    const form = document.getElementById('admissions');
    if (!form) return;
    const io = new IntersectionObserver(([e]) => {
      atForm.current = e.isIntersecting;
      sync();
    });
    io.observe(form);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!ready) return null;

  return (
    <LayoutGroup>
      <div className="pointer-events-none fixed inset-x-3 bottom-[max(12px,env(safe-area-inset-bottom))] z-50 flex items-center justify-between gap-2 sm:inset-x-6 sm:bottom-6">
        {/* Call — left */}
        <motion.a
          layout
          href={CONTACT.tel}
          aria-label={`Call Ribat Residential Academy at ${CONTACT.phone}`}
          initial={{ opacity: 0, scale: 0.4, x: -20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ ...spring, delay: 0.3 }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.92 }}
          className="group pointer-events-auto relative flex h-14 shrink-0 items-center gap-2 rounded-full bg-emerald pr-1 pl-1 text-white shadow-[0_14px_30px_-10px_rgba(6,42,28,0.7)] ring-1 ring-gold/40"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-emerald-soft to-emerald-deep">
            <Phone className="h-[22px] w-[22px] text-gold" strokeWidth={2.2} />
          </span>
          {/* label on desktop hover */}
          <span className="hidden max-w-0 overflow-hidden pr-0 text-[14.5px] font-semibold whitespace-nowrap transition-all duration-300 group-hover:max-w-[180px] group-hover:pr-4 md:block">
            {CONTACT.phone}
          </span>
        </motion.a>

        {/* Apply now — phones only, between the two */}
        <AnimatePresence>
          {showApply && (
            <motion.a
              key="apply"
              layout
              href="#admissions"
              initial={{ opacity: 0, y: 24, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.9 }}
              transition={spring}
              className="pointer-events-auto flex h-14 flex-1 items-center justify-center gap-1.5 rounded-full bg-white text-[16px] font-semibold text-emerald shadow-[0_14px_30px_-12px_rgba(0,0,0,0.35)] ring-1 ring-black/5 md:hidden"
            >
              Apply now <ArrowUpRight className="h-4 w-4" />
            </motion.a>
          )}
        </AnimatePresence>

        {/* WhatsApp — right */}
        <motion.a
          layout
          href={CONTACT.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Ribat Residential Academy on WhatsApp"
          initial={{ opacity: 0, scale: 0.4, x: 20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ ...spring, delay: 0.45 }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.92 }}
          className="group pointer-events-auto relative flex h-14 shrink-0 items-center rounded-full bg-[#25D366] pr-1 pl-1 text-white shadow-[0_14px_30px_-10px_rgba(37,211,102,0.75)]"
        >
          {/* soft attention pulse */}
          <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-30 [animation-duration:2.4s]" />
          <span className="hidden max-w-0 overflow-hidden pl-0 text-[14.5px] font-semibold whitespace-nowrap transition-all duration-300 group-hover:max-w-[180px] group-hover:pl-4 md:block">
            Chat on WhatsApp
          </span>
          <span className="relative flex h-12 w-12 items-center justify-center">
            <WhatsAppIcon className="h-[27px] w-[27px]" />
          </span>
        </motion.a>
      </div>
    </LayoutGroup>
  );
};
