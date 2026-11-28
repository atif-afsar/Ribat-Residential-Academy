import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { cancelFrame, frame, type FrameData } from 'motion/react';

let lenisInstance: Lenis | null = null;
let wake: () => void = () => {};

/**
 * Premium smooth scrolling on every device (wheel + touch inertia via Lenis `syncTouch`).
 *
 * Performance: Lenis is ticked from Motion's frame loop (same frame as the
 * scroll-linked animations) and ONLY while the page is moving — the loop
 * sleeps once the glide settles, so an idle page costs nothing.
 */
export function useSmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!reduce) {
      // Budget phones (≤4 cores or ≤3 GB RAM) keep the browser's native touch momentum —
      // JS-driven touch scrolling would cost them frames. Everyone else gets Lenis touch glide.
      const nav = navigator as Navigator & { deviceMemory?: number };
      const lowEnd = (nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 3;
      const lenis = new Lenis({
        lerp: 0.085, // wheel glide: soft, weighted, premium
        smoothWheel: true,
        syncTouch: !lowEnd, // smooth inertial scrolling on phones too
        syncTouchLerp: 0.075, // Lenis-tuned touch glide
        touchInertiaExponent: 1.7, // natural phone-like momentum
        touchMultiplier: 1,
        wheelMultiplier: 1,
        allowNestedScroll: true, // sideways rows & the profile sheet scroll natively
        autoRaf: false,
      });
      lenisInstance = lenis;

      let running = false;
      let fresh = true;
      let idleFrames = 0;
      const tick = (data: FrameData) => {
        // After sleeping, re-sync Lenis's clock so the first frame advances one
        // frame's worth (otherwise the long gap would finish the glide instantly).
        if (fresh) {
          lenis.time = data.timestamp - 1000 / 60;
          fresh = false;
        }
        lenis.raf(data.timestamp);
        if (lenis.isScrolling) idleFrames = 0;
        else idleFrames++;
        // keep ticking through the glide, then a short grace period, then sleep
        if (idleFrames < 12) frame.read(tick);
        else running = false;
      };
      wake = () => {
        idleFrames = 0;
        if (running) return;
        running = true;
        fresh = true;
        frame.read(tick);
      };

      const inputs: (keyof WindowEventMap)[] = ['wheel', 'touchstart', 'touchmove', 'touchend', 'keydown', 'pointerdown'];
      inputs.forEach((ev) => window.addEventListener(ev, wake, { passive: true }));
      lenis.on('scroll', wake);
      if (document.documentElement.classList.contains('is-loading')) lenis.stop();
      wake();

      const onReady = () => {
        lenis.start();
        wake();
      };
      window.addEventListener('ribat:ready', onReady);

      const cleanupLenis = () => {
        inputs.forEach((ev) => window.removeEventListener(ev, wake));
        window.removeEventListener('ribat:ready', onReady);
        cancelFrame(tick);
        lenis.destroy();
        lenisInstance = null;
        wake = () => {};
      };
      const off = attachAnchorLinks();
      return () => {
        off();
        cleanupLenis();
      };
    }

    return attachAnchorLinks();
  }, []);
}

/** In-page "#section" links glide smoothly (offset for the fixed navbar). */
function attachAnchorLinks() {
  const onClick = (e: MouseEvent) => {
    const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null;
    if (!a) return;
    const id = a.getAttribute('href')!;
    if (id.length < 2) return;
    const el = document.querySelector(id);
    if (!el) return;
    e.preventDefault();
    scrollToTarget(el as HTMLElement);
  };
  document.addEventListener('click', onClick);
  return () => document.removeEventListener('click', onClick);
}

export function scrollToTarget(el: HTMLElement | string) {
  const target = typeof el === 'string' ? (document.querySelector(el) as HTMLElement | null) : el;
  if (!target) return;
  if (lenisInstance) {
    lenisInstance.scrollTo(target, { offset: -72, duration: 1.4, easing: (t) => 1 - Math.pow(1 - t, 4) });
    wake();
  } else {
    const top = target.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}

export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() =>
    typeof window === 'undefined' ? false : window.matchMedia(query).matches
  );
  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = () => setMatches(mql.matches);
    onChange();
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, [query]);
  return matches;
}

export function useViewport() {
  const [size, setSize] = useState(() => ({
    w: typeof window === 'undefined' ? 1280 : window.innerWidth,
    h: typeof window === 'undefined' ? 800 : window.innerHeight,
  }));
  useEffect(() => {
    const onResize = () => setSize({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return size;
}

/** Freeze page scrolling (incl. Lenis) while a dialog is open. */
export function setScrollLocked(locked: boolean) {
  if (lenisInstance) {
    if (locked) lenisInstance.stop();
    else {
      lenisInstance.start();
      wake();
    }
  }
  document.documentElement.style.overflow = locked ? 'hidden' : '';
}

/**
 * Marks every top-level section that is off screen with [data-offscreen];
 * CSS then pauses its looping animations so idle frames cost nothing.
 */
export function usePauseOffscreenLoops() {
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>('main > section, footer');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.removeAttribute('data-offscreen');
          else e.target.setAttribute('data-offscreen', '');
        });
      },
      { rootMargin: '150px 0px' }
    );
    targets.forEach((t) => {
      t.setAttribute('data-offscreen', '');
      io.observe(t);
    });
    return () => io.disconnect();
  }, []);
}
