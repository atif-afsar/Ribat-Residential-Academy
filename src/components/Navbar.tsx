import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { MORE_LINKS, NAV_LINKS } from '../data/academyData';
import { RibatArchMark } from './RibatMotifs';
import { useIntroReady } from '../lib/loader';
import { scrollToTarget } from '../lib/hooks';

/** Crest + wordmark lockup for dark backgrounds. */
const Brand: React.FC = () => (
  <a href="#top" className="group flex items-center gap-3" aria-label="Ribat Residential Academy — home">
    <span className="relative flex h-11 w-11 shrink-0 items-center sm:h-12 sm:w-12 justify-center rounded-full ring-1 ring-gold/35 transition-colors duration-300 group-hover:ring-gold/70">
      <RibatArchMark variant="light" className="h-[30px] w-[30px] sm:h-[34px] sm:w-[34px]" />
    </span>
    <span className="flex flex-col leading-none">
      <span className="font-display text-[19px] font-semibold tracking-[0.22em] text-white">RIBAT</span>
      <span className="mt-[5px] text-[9.5px] font-semibold tracking-[0.24em] text-gold uppercase">
        Residential Academy
      </span>
    </span>
  </a>
);

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>('');
  const ready = useIntroReady();

  // Read scroll via Motion's batched frame loop (no forced reflow); set state only on change.
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, 'change', (y) => {
    const next = y > 12;
    setScrolled((prev) => (prev === next ? prev : next));
  });

  /**
   * Mobile menu links: close the menu first, then scroll once the panel has
   * collapsed. Scrolling in the same tick as the close gets cancelled on iOS
   * Safari (the smooth scroll is interrupted by the re-render/layout change).
   */
  const goTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    e.stopPropagation();
    e.nativeEvent.stopImmediatePropagation();
    setOpen(false);
    window.setTimeout(() => {
      const el = document.querySelector(href) as HTMLElement | null;
      if (!el) return;
      scrollToTarget(el);
      if (history.replaceState) history.replaceState(null, '', href);
    }, 320);
  };

  useEffect(() => {

    const ids = NAV_LINKS.map((l) => l.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={ready ? { y: 0, opacity: 1 } : undefined}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 bg-emerald transition-shadow duration-500 ${
        scrolled ? 'shadow-[0_10px_30px_-12px_rgba(6,42,28,0.55)]' : ''
      }`}
    >
      {/* thin gold hairline */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <div className="mx-auto flex h-[68px] max-w-[1240px] items-center justify-between px-4 sm:px-8">
        <Brand />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'true' : undefined}
                className={`relative flex items-center gap-1.5 rounded-full px-3 py-2 text-[14px] font-medium transition-colors duration-200 ${
                  isActive ? 'text-white' : 'text-white/70 hover:bg-white/[0.07] hover:text-white'
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full bg-gold transition-all duration-300 ${
                    isActive ? 'scale-100 opacity-100' : 'w-0 scale-0 opacity-0'
                  }`}
                />
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#admissions"
            className="group hidden items-center gap-1.5 rounded-full bg-leaf px-5 py-2.5 text-[14px] font-semibold text-white transition-[background-color,color,transform] duration-200 hover:scale-[1.03] hover:bg-white hover:text-emerald-deep sm:inline-flex"
          >
            Apply now
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/15 transition-colors hover:bg-white/15 lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/10 bg-emerald lg:hidden"
          >
            <div className="px-4 pt-2 pb-5">
              {[...NAV_LINKS, ...MORE_LINKS].map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => goTo(e, link.href)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i + 0.05 }}
                  className={`flex items-center justify-between border-b border-white/10 px-1 py-4 text-[17px] font-medium ${
                    active === link.href ? 'text-gold' : 'text-white'
                  }`}
                >
                  {link.label}
                  <ArrowUpRight className="h-4 w-4 opacity-50" />
                </motion.a>
              ))}
              <a
                href="#admissions"
                onClick={(e) => goTo(e, '#admissions')}
                className="mt-5 flex items-center justify-center gap-1.5 rounded-full bg-leaf px-4 py-3.5 text-[16px] font-semibold text-white"
              >
                Apply now <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
