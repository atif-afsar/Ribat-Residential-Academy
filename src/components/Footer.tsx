import React from 'react';
import { motion } from 'motion/react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { ACADEMY, CONTACT, PROGRAMS } from '../data/academyData';
import { WhatsAppIcon } from './ui/WhatsAppIcon';
import { InstagramIcon } from './ui/InstagramIcon';
import { RibatArchMark } from './RibatMotifs';
import { LANDING_PAGES } from '../seo/landingPages';

const linkCls = 'text-[15px] text-ink/70 transition-colors hover:text-ink';

export const Footer: React.FC = () => (
  <footer className="mx-auto max-w-[1240px] px-4 pt-10 pb-28 sm:px-8">
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-[26px] bg-soft p-7 sm:p-10"
    >
      <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2">
            <RibatArchMark className="h-8 w-8" />
            <span className="eyebrow text-muted">{ACADEMY.unitLine}</span>
          </div>
          <h2 className="display mt-5 text-[1.7rem]">Taleem and Tarbiyah.</h2>
          <p className="mt-3 max-w-[34ch] text-[15.5px] leading-relaxed text-muted sm:text-[16px]">
            {ACADEMY.name} — {ACADEMY.mainTheme}. Schooling at {ACADEMY.schooling}.
          </p>
        </div>

        <div>
          <p className="text-[15px] font-semibold">Programs</p>
          <ul className="mt-3 space-y-2">
            {PROGRAMS.map((p) => (
              <li key={p.id}>
                <a href="#programs" className={`${linkCls} inline-flex items-center gap-1.5`}>
                  {p.grades}
                  <span className="rounded bg-surface px-1.5 py-px text-[11.5px] font-semibold text-emerald-soft">
                    {p.years} yr
                  </span>
                </a>
              </li>
            ))}
            <li>
              <a href="#schooling" className={linkCls}>
                ACN International School
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-[15px] font-semibold">Campus</p>
          <ul className="mt-3 space-y-2">
            <li><a href="#results" className={linkCls}>Results</a></li>
            <li><a href="#faculty" className={linkCls}>Faculty</a></li>
            <li><a href="#vision" className={linkCls}>Our vision</a></li>
            <li><a href="#features" className={linkCls}>Key features</a></li>
            <li><a href="#rhythm" className={linkCls}>Salah timetable</a></li>
            <li><a href="#faq" className={linkCls}>FAQ</a></li>
            <li>
              <a href="#admissions" className={`${linkCls} inline-flex items-center gap-1.5`}>
                Admissions
                <span className="rounded bg-maroon px-1.5 py-px text-[11.5px] font-semibold text-white">Open</span>
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-[15px] font-semibold">Contact</p>
          <ul className="mt-3 space-y-2 text-[15px] text-ink/70">
            <li className="flex items-start gap-2">
              <MapPin className="mt-1 h-3.5 w-3.5 shrink-0" />
              <address className="max-w-[30ch] not-italic">{ACADEMY.address}</address>
            </li>
            <li>
              <a href={CONTACT.tel} className="inline-flex items-center gap-2 font-medium text-ink transition-colors hover:text-emerald">
                <Phone className="h-3.5 w-3.5" /> {CONTACT.phone}
              </a>
            </li>
            <li>
              <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-medium text-[#128C4B] transition-colors hover:text-emerald">
                <WhatsAppIcon className="h-4 w-4" /> WhatsApp us
              </a>
            </li>
            <li>
              <a href={ACADEMY.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-medium text-[#C13584] transition-colors hover:text-emerald">
                <InstagramIcon className="h-4 w-4" /> @ribat_residential_academy
              </a>
            </li>
            <li>
              <a href={`mailto:${ACADEMY.email}`} className="inline-flex items-center gap-2 break-all transition-colors hover:text-emerald">
                <Mail className="h-3.5 w-3.5 shrink-0" /> {ACADEMY.email}
              </a>
            </li>
            <li className="text-muted">{ACADEMY.hours}</li>
          </ul>
        </div>
      </div>

      {/* Keyword landing pages — internal links help Google find and rank them */}
      <nav aria-label="Popular searches" className="mt-10 border-t border-line pt-6">
        <p className="text-[15px] font-semibold">Popular searches</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {LANDING_PAGES.map((p) => (
            <li key={p.slug}>
              <a
                href={`/${p.slug}/`}
                className="inline-block rounded-full bg-surface px-3.5 py-1.5 text-[13.5px] text-ink/75 ring-1 ring-black/[0.06] transition-colors hover:text-ink"
              >
                {p.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-8 flex flex-col justify-between gap-2 border-t border-line pt-5 text-[13.5px] text-muted sm:flex-row">
        <span>{ACADEMY.name}</span>
        <span>© {new Date().getFullYear()} All rights reserved.</span>
      </div>
    </motion.div>
  </footer>
);
