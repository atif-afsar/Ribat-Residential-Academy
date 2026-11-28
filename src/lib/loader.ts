import { useEffect, useState } from 'react';

declare global {
  interface Window {
    __ribatReady?: boolean;
  }
}

const READY_EVENT = 'ribat:ready';
const SEEN_KEY = 'ribat-seen';

const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, Math.max(0, ms)));

function markReady() {
  window.__ribatReady = true;
  window.dispatchEvent(new Event(READY_EVENT));
}

/**
 * Drives the HTML loader in index.html: waits for fonts + page load
 * (with a minimum so the crest animation completes, and a hard cap so
 * it never blocks), then lifts the curtain and signals the intro.
 */
export function runLoader() {
  const el = document.getElementById('loader');
  const root = document.documentElement;
  if (!el) {
    root.classList.remove('is-loading');
    markReady();
    return;
  }

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const quick = root.classList.contains('ld-quick');
  const minTime = reduce ? 300 : quick ? 900 : 2000; // ms since navigation start

  const pageLoaded = new Promise<void>((r) =>
    document.readyState === 'complete' ? r() : window.addEventListener('load', () => r(), { once: true })
  );
  const fontsReady = document.fonts ? document.fonts.ready.then(() => undefined) : Promise.resolve();

  Promise.race([
    Promise.all([pageLoaded, fontsReady, wait(minTime - performance.now())]),
    wait(4500),
  ]).then(() => {
    el.classList.add('complete');
    try {
      sessionStorage.setItem(SEEN_KEY, '1');
    } catch {
      /* storage unavailable — fine */
    }
    setTimeout(() => {
      el.classList.add('done');
      root.classList.remove('is-loading');
      markReady();
      setTimeout(() => el.remove(), 1100);
    }, 320);
  });
}

/** true once the loader curtain starts lifting (intro animations wait for this). */
export function useIntroReady() {
  const [ready, setReady] = useState(() => typeof window !== 'undefined' && !!window.__ribatReady);
  useEffect(() => {
    if (ready) return;
    const on = () => setReady(true);
    window.addEventListener(READY_EVENT, on);
    if (window.__ribatReady) setReady(true);
    return () => window.removeEventListener(READY_EVENT, on);
  }, [ready]);
  return ready;
}
