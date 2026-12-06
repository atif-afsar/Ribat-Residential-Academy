import React from 'react';
import { ACADEMY, CONTACT, FACULTY, GRAVITY_RESULTS, JEE_ADV_TOP, NEET_ACHIEVERS, PROGRAMS } from '../data/academyData';
import { RibatArchMark } from '../components/RibatMotifs';
import { LANDING_PAGES, type LandingPage as Page } from './landingPages';
import { ARTICLES } from './articles';

/** Last real content update — change this whenever the articles/pages are edited. */
const ISO_DATE = '2026-12-06';
const NICE_DATE = '6 December 2026';

/**
 * Static keyword landing page. Rendered to HTML at build time and served
 * without JavaScript: fast to crawl, nothing hidden behind animations.
 */

const SITE = ACADEMY.site;

/** Search images for a page (made by scripts/make-seo-images.py). */
export const seoImages = (slug: string) => ({
  wide: `/images/seo/${slug}-16x9.jpg`,
  standard: `/images/seo/${slug}-4x3.jpg`,
  square: `/images/seo/${slug}-1x1.jpg`,
  og: `/images/seo/${slug}-og.jpg`,
});

function Header() {
  return (
    <header className="bg-emerald">
      <div className="mx-auto flex h-[68px] max-w-[1100px] items-center justify-between px-4 sm:px-8">
        <a href="/" className="flex items-center gap-3" aria-label={`${ACADEMY.name} — home`}>
          <span className="flex h-11 w-11 items-center justify-center rounded-full ring-1 ring-gold/35">
            <RibatArchMark variant="light" className="h-[30px] w-[30px]" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-[19px] font-semibold tracking-[0.22em] text-white">RIBAT</span>
            <span className="mt-[5px] text-[9.5px] font-semibold tracking-[0.24em] text-gold uppercase">Residential Academy</span>
          </span>
        </a>
        <a href="/#admissions" className="rounded-full bg-leaf px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-white hover:text-emerald-deep">
          Apply now
        </a>
      </div>
    </header>
  );
}

function Breadcrumbs({ page }: { page: Page }) {
  return (
    <nav aria-label="Breadcrumb" className="text-[13.5px] text-muted">
      <ol className="flex flex-wrap items-center gap-1.5">
        <li>
          <a href="/" className="hover:text-ink">Home</a>
        </li>
        <li aria-hidden="true">›</li>
        <li aria-current="page" className="text-ink/80">{page.label}</li>
      </ol>
    </nav>
  );
}

function ResultsStrip({ focus }: { focus: Page['focus'] }) {
  const neet = GRAVITY_RESULTS.filter((r) => r.exam.startsWith('NEET'));
  const jee = GRAVITY_RESULTS.filter((r) => r.exam.startsWith('JEE'));
  const posters = focus === 'neet' ? neet : focus === 'jee' ? jee : [...jee, ...neet].slice(0, 4);
  return (
    <section aria-labelledby="results-h" className="mt-14 rounded-[24px] bg-emerald p-5 text-white sm:p-8">
      <p className="eyebrow text-gold">Results · Gravity Classes, Aligarh</p>
      <h2 id="results-h" className="mt-2 font-display text-[26px] leading-tight font-semibold sm:text-[32px]">
        {focus === 'neet' ? 'NEET toppers' : focus === 'jee' ? 'JEE toppers' : 'JEE & NEET toppers'} taught by our faculty
      </h2>
      <div className="mt-5 grid grid-cols-3 gap-2 text-center sm:gap-4">
        {focus !== 'neet' &&
          JEE_ADV_TOP.map((a) => (
            <div key={a.rank} className="rounded-2xl bg-white/[0.06] p-3 ring-1 ring-white/10">
              <img src={`/images/results/jee-adv-air-${a.rank}.webp`} alt={`${a.name} — JEE Advanced AIR ${a.rank}, Gravity Classes Aligarh`} width={120} height={120} loading="lazy" className="mx-auto w-full max-w-[96px] rounded-full" />
              <p className="mt-2 font-display text-[20px] font-bold text-gold">AIR {a.rank}</p>
              <p className="text-[12.5px] text-white/70">{a.name} · JEE Advanced</p>
            </div>
          ))}
        {focus === 'neet' &&
          NEET_ACHIEVERS.slice(0, 3).map((n) => (
            <div key={n.photo} className="rounded-2xl bg-white/[0.06] p-3 ring-1 ring-white/10">
              <img src={n.photo} alt={`NEET achiever — ${n.marks}/720 marks, Gravity Classes Aligarh`} width={120} height={120} loading="lazy" className="mx-auto w-full max-w-[96px] rounded-full" />
              <p className="mt-2 font-display text-[20px] font-bold text-gold">{n.marks}/720</p>
              <p className="text-[12.5px] text-white/70">NEET marks</p>
            </div>
          ))}
      </div>
      <div className={`mt-4 grid grid-cols-2 gap-2 sm:gap-4 ${posters.length >= 4 ? 'sm:grid-cols-4' : posters.length === 3 ? 'sm:grid-cols-3' : 'mx-auto max-w-[560px]'}`}>
        {posters.map((r) => (
          <figure key={r.id} className="overflow-hidden rounded-2xl bg-white">
            <img src={r.poster.replace(/\.webp$/, '-800.webp')} alt={`${r.name} — ${r.exam}, ${r.detail}`} width={400} height={400} loading="lazy" className="aspect-square w-full object-contain" />
            <figcaption className="px-2 py-2 text-center text-[12.5px] font-semibold text-emerald">
              {r.name} · {r.exam}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Faculty({ focus }: { focus: Page['focus'] }) {
  const list = FACULTY.filter((f) =>
    focus === 'neet' ? f.subject !== 'Mathematics' : focus === 'jee' ? f.subject !== 'Biology' : true
  );
  return (
    <section aria-labelledby="faculty-h" className="mt-14">
      <h2 id="faculty-h" className="font-display text-[26px] leading-tight font-semibold tracking-tight sm:text-[32px]">
        {focus === 'neet' ? 'Our NEET faculty' : focus === 'jee' ? 'Our IIT-JEE faculty' : 'Our JEE & NEET faculty'}
      </h2>
      <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {list.map((f) => (
          <li key={f.id} className="rounded-2xl bg-surface p-3 ring-1 ring-black/[0.04]">
            <img src={f.photo.replace(/\.webp$/, '-800.webp')} alt={`${f.name}, ${f.subject} faculty — Ribat Residential Academy, Aligarh`} width={200} height={250} loading="lazy" className="aspect-[4/5] w-full rounded-xl object-cover object-top" />
            <p className="mt-2 font-display text-[16px] font-semibold">{f.name}</p>
            <p className="text-[13px] text-muted">{f.subject}{f.former ? ` · ${f.former}` : ''}</p>
            <p className="text-[13px] text-ink/80">
              Mentor of <strong className="text-maroon">AIR {f.mentorOf.air}</strong> in {f.mentorOf.exam}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export const LandingPage: React.FC<{ page: Page }> = ({ page }) => {
  const others = LANDING_PAGES.filter((p) => p.slug !== page.slug);
  return (
    <>
      <Header />
      <main className="mx-auto max-w-[1100px] px-4 py-8 sm:px-8 sm:py-12">
        <Breadcrumbs page={page} />

        <article>
          <header className="mt-6">
            <p className="eyebrow text-emerald-soft">{page.eyebrow}</p>
            <h1 className="display mt-3 text-[2.2rem] sm:text-5xl lg:text-[3.4rem]">{page.h1}</h1>
            {page.intro.map((p, i) => (
              <p key={i} className={`mt-5 max-w-[70ch] leading-relaxed ${i === 0 ? 'text-[17px] text-ink sm:text-[19px]' : 'text-[16px] text-muted sm:text-[17px]'}`}>
                {p}
              </p>
            ))}
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="/#admissions" className="rounded-full bg-ink px-6 py-3 text-[15px] font-semibold text-white hover:bg-emerald">Apply for admission</a>
              <a href={CONTACT.tel} className="rounded-full bg-surface px-6 py-3 text-[15px] font-semibold text-ink ring-1 ring-black/10 hover:bg-soft">Call {CONTACT.phone}</a>
              <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#25D366] px-6 py-3 text-[15px] font-semibold text-white">WhatsApp us</a>
            </div>
          </header>

          {/* Main page image — Google uses it as the search-result thumbnail */}
          <figure className="mt-10 overflow-hidden rounded-[22px] shadow-[0_30px_60px_-36px_rgba(11,61,42,0.55)]">
            <img
              src={seoImages(page.slug).wide}
              alt={`${page.h1} — Ribat Residential Academy, Aligarh: toppers taught by Gravity Classes faculty`}
              width={1600}
              height={900}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="aspect-video w-full object-cover"
            />
          </figure>

          {/* Quick facts — answer-first summary for readers and AI overviews */}
          <section aria-labelledby="facts-h" className="mt-10 rounded-[22px] bg-cream p-5 ring-1 ring-gold/40 sm:p-7">
            <h2 id="facts-h" className="font-display text-[20px] font-semibold">Ribat at a glance</h2>
            <dl className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
              {page.quickFacts.map((f) => (
                <div key={f.label}>
                  <dt className="text-[12.5px] font-semibold tracking-wide text-muted uppercase">{f.label}</dt>
                  <dd className="font-display text-[17px] font-semibold text-emerald">{f.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          {ARTICLES[page.slug] && (
            <section aria-labelledby="proof-h" className="mt-12 max-w-[72ch]">
              <h2 id="proof-h" className="font-display text-[26px] leading-tight font-semibold tracking-tight sm:text-[32px]">
                {ARTICLES[page.slug].h2}
              </h2>
              <p className="mt-2 text-[13.5px] text-muted">
                By the {ACADEMY.name} academic team · Updated <time dateTime={ISO_DATE}>{NICE_DATE}</time>
              </p>
              {ARTICLES[page.slug].paras.map((p, i) => (
                <p key={i} className="mt-4 text-[16px] leading-relaxed text-ink/85 sm:text-[17px]">{p}</p>
              ))}
            </section>
          )}

          {page.sections.map((s) => (
            <section key={s.h2} className="mt-12">
              <h2 className="font-display text-[26px] leading-tight font-semibold tracking-tight sm:text-[32px]">{s.h2}</h2>
              {s.paras.map((p, i) => (
                <p key={i} className="mt-4 max-w-[72ch] text-[16px] leading-relaxed text-ink/80 sm:text-[17px]">{p}</p>
              ))}
              {s.bullets && (
                <ul className="mt-4 max-w-[72ch] space-y-2.5">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex gap-3 text-[16px] leading-relaxed text-ink/85">
                      <span className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                      {b}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <ResultsStrip focus={page.focus} />
          <Faculty focus={page.focus} />

          <section aria-labelledby="programs-h" className="mt-14">
            <h2 id="programs-h" className="font-display text-[26px] leading-tight font-semibold tracking-tight sm:text-[32px]">Programs & admission</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {PROGRAMS.map((p) => (
                <div key={p.id} className="rounded-2xl bg-surface p-5 ring-1 ring-black/[0.04]">
                  <p className="text-[13px] font-semibold text-muted">{p.grades}</p>
                  <h3 className="mt-1 font-display text-[20px] font-semibold">{p.label}</h3>
                  <p className="text-[14.5px] text-emerald">{p.track}</p>
                  <p className="mt-2 text-[14px] text-muted">{p.note}</p>
                </div>
              ))}
            </div>
            <p className="mt-5 text-[16px] text-ink/80">
              Admissions are open. <a href="/#admissions" className="font-semibold text-emerald underline underline-offset-4">Fill in the enquiry form</a>, call{' '}
              <a href={CONTACT.tel} className="font-semibold text-emerald underline underline-offset-4">{CONTACT.phone}</a> or{' '}
              <a href={CONTACT.whatsapp} className="font-semibold text-emerald underline underline-offset-4" target="_blank" rel="noopener noreferrer">message us on WhatsApp</a>.
            </p>
          </section>

          <section aria-labelledby="faq-h" className="mt-14">
            <h2 id="faq-h" className="font-display text-[26px] leading-tight font-semibold tracking-tight sm:text-[32px]">Frequently asked questions</h2>
            <div className="mt-5 divide-y divide-line rounded-[22px] bg-surface px-5 ring-1 ring-black/[0.04] sm:px-7">
              {page.faqs.map((f) => (
                <div key={f.q} className="py-5">
                  <h3 className="font-display text-[18px] font-semibold">{f.q}</h3>
                  <p className="mt-2 text-[15.5px] leading-relaxed text-muted">{f.a}</p>
                </div>
              ))}
            </div>
          </section>
        </article>

        <nav aria-labelledby="related-h" className="mt-14">
          <h2 id="related-h" className="font-display text-[22px] font-semibold">Explore more</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            <li><a href="/" className="inline-block rounded-full bg-emerald px-4 py-2 text-[14px] font-semibold text-white">Ribat Residential Academy — home</a></li>
            {others.map((p) => (
              <li key={p.slug}>
                <a href={`/${p.slug}/`} className="inline-block rounded-full bg-surface px-4 py-2 text-[14px] font-medium text-ink ring-1 ring-black/10 hover:bg-soft">{p.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </main>

      <footer className="border-t border-line bg-soft">
        <div className="mx-auto max-w-[1100px] px-4 py-8 text-[14.5px] text-muted sm:px-8">
          <p className="font-semibold text-ink">{ACADEMY.name}</p>
          <address className="mt-1 not-italic">
            {ACADEMY.address} · <a href={CONTACT.tel} className="hover:text-ink">{CONTACT.phone}</a> ·{' '}
            <a href={`mailto:${ACADEMY.email}`} className="hover:text-ink">{ACADEMY.email}</a>
          </address>
          <p className="mt-1">{ACADEMY.unitLine} · {ACADEMY.hours}</p>
          <p className="mt-1">
            <a href={ACADEMY.instagram} target="_blank" rel="noopener noreferrer" className="font-medium text-[#C13584] hover:text-ink">
              Follow us on Instagram — @ribat_residential_academy
            </a>
          </p>
        </div>
      </footer>
    </>
  );
};

/** <head> tags + JSON-LD for a landing page (string, injected at build time). */
export function landingHead(page: Page): string {
  const url = `${SITE}/${page.slug}/`;
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: page.title,
        description: page.description,
        inLanguage: 'en-IN',
        isPartOf: { '@id': `${SITE}/#website` },
        about: { '@id': `${SITE}/#organization` },
        breadcrumb: { '@id': `${url}#breadcrumb` },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: SITE + seoImages(page.slug).wide,
          width: 1600,
          height: 900,
          caption: page.h1,
        },
        image: [SITE + seoImages(page.slug).square, SITE + seoImages(page.slug).standard, SITE + seoImages(page.slug).wide],
        thumbnailUrl: SITE + seoImages(page.slug).square,
        dateModified: ISO_DATE,
      },
      ...(ARTICLES[page.slug]
        ? [
            {
              '@type': 'Article',
              '@id': `${url}#article`,
              headline: ARTICLES[page.slug].h2,
              about: ARTICLES[page.slug].phrase,
              mainEntityOfPage: { '@id': `${url}#webpage` },
              author: { '@id': `${SITE}/#organization` },
              publisher: { '@id': `${SITE}/#organization` },
              dateModified: ISO_DATE,
              image: [SITE + seoImages(page.slug).square, SITE + seoImages(page.slug).standard, SITE + seoImages(page.slug).wide],
              inLanguage: 'en-IN',
            },
          ]
        : []),
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: page.label, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: page.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
      {
        '@type': ['EducationalOrganization', 'LocalBusiness'],
        '@id': `${SITE}/#organization`,
        name: ACADEMY.name,
        url: `${SITE}/`,
        logo: `${SITE}/icons/icon-512.png`,
        image: `${SITE}/og-image.jpg`,
        telephone: '+91-86799-00256',
        email: ACADEMY.email,
        sameAs: [...ACADEMY.sameAs],
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'ACN City, New Kasimpur Power House Colony Road, Saatha',
          addressLocality: 'Aligarh',
          addressRegion: 'Uttar Pradesh',
          postalCode: '202127',
          addressCountry: 'IN',
        },
      },
    ],
  };
  return [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large" />`,
    `<meta property="og:type" content="article" />`,
    `<meta property="og:site_name" content="${esc(ACADEMY.name)}" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(page.title)}" />`,
    `<meta property="og:description" content="${esc(page.description)}" />`,
    `<link rel="preload" as="image" href="${seoImages(page.slug).wide}" fetchpriority="high" />`,
    `<meta property="og:image" content="${SITE}${seoImages(page.slug).og}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(page.h1)} — Ribat Residential Academy, Aligarh" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(page.title)}" />`,
    `<meta name="twitter:description" content="${esc(page.description)}" />`,
    `<meta name="twitter:image" content="${SITE}${seoImages(page.slug).og}" />`,
    `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ');
}
