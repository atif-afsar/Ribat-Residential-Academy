import React from 'react';
import { Plus } from 'lucide-react';
import { FAQS } from '../data/academyData';

/** FAQPage structured data (Google reads the same Q&A shown on the page). */
const faqJsonLd = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});

/**
 * Plain <details> elements: answers are in the HTML (crawlable) and the
 * accordion works without JavaScript.
 */
export const FaqSection: React.FC = () => (
  <section id="faq" aria-labelledby="faq-heading" className="mx-auto max-w-[1000px] px-4 py-16 sm:px-8 sm:py-24">
    <p className="eyebrow text-muted">
      FAQ · <span className="text-emerald-soft">Admissions</span>
    </p>
    <h2 id="faq-heading" className="display mt-4 text-[2.2rem] sm:text-5xl">
      Questions parents ask <span className="text-ghost">about Ribat.</span>
    </h2>

    <div className="mt-10 divide-y divide-line rounded-[24px] bg-surface px-5 ring-1 ring-black/[0.04] sm:px-8">
      {FAQS.map((f, i) => (
        <details key={f.q} className="group py-5" open={i === 0}>
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 [&::-webkit-details-marker]:hidden">
            <h3 className="font-display text-[17px] leading-snug font-semibold tracking-tight text-ink sm:text-[19px]">{f.q}</h3>
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-page text-emerald transition-transform duration-300 group-open:rotate-45">
              <Plus className="h-4 w-4" />
            </span>
          </summary>
          <p className="mt-3 max-w-[70ch] text-[15.5px] leading-relaxed text-muted">{f.a}</p>
        </details>
      ))}
    </div>

    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd }} />
  </section>
);
