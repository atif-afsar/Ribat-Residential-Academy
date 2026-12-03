import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

/**
 * Quran ayat & hadith on seeking knowledge (ʿilm).
 * Selection inspired by arabicunlocked.com/blog/the-quranic-word-series-ilm/.
 * English: Sahih International (Quran); hadith as commonly translated.
 */
export interface Verse {
  arabic: string;
  english: string;
  ref: string;
}

export const VERSES = {
  hadithIlm: {
    arabic: 'طَلَبُ الْعِلْمِ فَرِيضَةٌ عَلَى كُلِّ مُسْلِمٍ',
    english: 'Seeking knowledge is an obligation on every Muslim.',
    ref: 'Sunan Ibn Majah 224',
  },
  iqra: {
    arabic: 'ٱقۡرَأۡ وَرَبُّكَ ٱلۡأَكۡرَمُ ۝ ٱلَّذِي عَلَّمَ بِٱلۡقَلَمِ ۝ عَلَّمَ ٱلۡإِنسَٰنَ مَا لَمۡ يَعۡلَمۡ',
    english: 'Recite, and your Lord is the most Generous — who taught by the pen, taught man that which he knew not.',
    ref: 'Surah Al-ʿAlaq 96:3–5',
  },
  zidniIlma: {
    arabic: 'وَقُل رَّبِّ زِدۡنِي عِلۡمٗا',
    english: 'And say, “My Lord, increase me in knowledge.”',
    ref: 'Surah Ta-Ha 20:114',
  },
  laIlmaLana: {
    arabic: 'سُبۡحَٰنَكَ لَا عِلۡمَ لَنَآ إِلَّا مَا عَلَّمۡتَنَآۖ إِنَّكَ أَنتَ ٱلۡعَلِيمُ ٱلۡحَكِيمُ',
    english: 'Exalted are You; we have no knowledge except what You have taught us. Indeed, it is You who is the Knowing, the Wise.',
    ref: 'Surah Al-Baqarah 2:32',
  },
  yarfaillah: {
    arabic: 'يَرۡفَعِ ٱللَّهُ ٱلَّذِينَ ءَامَنُواْ مِنكُمۡ وَٱلَّذِينَ أُوتُواْ ٱلۡعِلۡمَ دَرَجَٰتٖۚ',
    english: 'Allah will raise those who have believed among you and those who were given knowledge, by degrees.',
    ref: 'Surah Al-Mujadila 58:11',
  },
  halYastawi: {
    arabic: 'قُلۡ هَلۡ يَسۡتَوِي ٱلَّذِينَ يَعۡلَمُونَ وَٱلَّذِينَ لَا يَعۡلَمُونَۗ',
    english: 'Say, “Are those who know equal to those who do not know?”',
    ref: 'Surah Az-Zumar 39:9',
  },
  yakhshaAllah: {
    arabic: 'إِنَّمَا يَخۡشَى ٱللَّهَ مِنۡ عِبَادِهِ ٱلۡعُلَمَٰٓؤُاْۗ',
    english: 'Only those fear Allah, from among His servants, who have knowledge.',
    ref: 'Surah Fatir 35:28',
  },
} satisfies Record<string, Verse>;

/** Rotates through these on the first screen. */
const HERO_ROTATION: Verse[] = [VERSES.hadithIlm, VERSES.iqra, VERSES.zidniIlma, VERSES.laIlmaLana];

/** Arabic line + reference + translation. */
function VerseBody({ v, tone }: { v: Verse; tone: 'light' | 'dark' }) {
  const dark = tone === 'dark';
  return (
    <>
      <p
        lang="ar"
        dir="rtl"
        className={`font-arabic text-[26px] leading-[1.9] sm:text-[34px] ${dark ? 'text-white' : 'text-emerald-deep'}`}
      >
        {v.arabic}
      </p>
      <p className={`mt-2 text-[13px] font-semibold tracking-wide ${dark ? 'text-gold' : 'text-maroon'}`}>[{v.ref}]</p>
      <p className={`mt-1.5 text-[15px] leading-relaxed font-medium sm:text-[17px] ${dark ? 'text-white/85' : 'text-ink/85'}`}>
        “{v.english}”
      </p>
    </>
  );
}

/** Hero card: Arabic on top, translation below, cycling every few seconds. */
export const HeroVerse: React.FC<{ className?: string }> = ({ className = '' }) => {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setI((n) => (n + 1) % HERO_ROTATION.length), 7000);
    return () => window.clearInterval(id);
  }, []);
  const v = HERO_ROTATION[i];

  return (
    <div
      className={`relative mx-auto max-w-[640px] overflow-hidden rounded-[22px] bg-cream px-5 py-5 text-center shadow-[0_20px_40px_-28px_rgba(11,61,42,0.5)] ring-1 ring-gold/40 sm:px-8 sm:py-6 ${className}`}
    >
      <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1.5 bg-gold" />
      <div className="min-h-[190px] sm:min-h-[200px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={v.ref}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5 }}
          >
            <VerseBody v={v} tone="light" />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="mt-3 flex justify-center gap-1.5" role="tablist" aria-label="Choose verse">
        {HERO_ROTATION.map((x, n) => (
          <button
            key={x.ref}
            type="button"
            role="tab"
            aria-selected={n === i}
            aria-label={x.ref}
            onClick={() => setI(n)}
            className={`h-1.5 rounded-full transition-all ${n === i ? 'w-6 bg-emerald' : 'w-1.5 bg-emerald/25'}`}
          />
        ))}
      </div>
    </div>
  );
};

/** Full-width verse placed between sections. */
export const VerseBand: React.FC<{ verse: Verse; tone?: 'light' | 'dark' }> = ({ verse, tone = 'light' }) => (
  <section aria-label={verse.ref} className="mx-auto max-w-[1240px] px-4 py-8 sm:px-8 sm:py-12">
    <motion.figure
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className={`relative mx-auto max-w-[860px] overflow-hidden rounded-[26px] px-6 py-8 text-center sm:px-12 sm:py-10 ${
        tone === 'dark' ? 'bg-emerald ring-1 ring-gold/25' : 'bg-cream ring-1 ring-gold/40'
      }`}
    >
      <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1.5 bg-gold" />
      <VerseBody v={verse} tone={tone} />
    </motion.figure>
  </section>
);
