/**
 * Keyword landing pages (static, prerendered at build time).
 *
 * Each page targets one search intent with unique, factual content.
 * Results quoted here are Gravity Classes, Aligarh results (Ribat is its
 * residential unit) exactly as published in the Ribat brochure — keep it
 * that way: never invent figures, fees or claims.
 */

export interface LandingSection {
  h2: string;
  paras: string[];
  bullets?: string[];
}

export interface LandingPage {
  slug: string;
  /** <title> — primary keyword first. */
  title: string;
  /** Meta description, ~150–160 characters. */
  description: string;
  /** Short label used in breadcrumbs and cross-links. */
  label: string;
  eyebrow: string;
  h1: string;
  /** Answer-first intro (first paragraph contains the exact keyword). */
  intro: string[];
  quickFacts: { label: string; value: string }[];
  /** Which results block to feature. */
  focus: 'neet' | 'jee' | 'both';
  sections: LandingSection[];
  faqs: { q: string; a: string }[];
}

const ADDRESS = 'ACN City, New Kasimpur Power House Colony Road, Saatha, Aligarh, Uttar Pradesh 202127';

const FACTS_COMMON = [
  { label: 'Location', value: 'ACN City, Saatha, Aligarh (U.P.)' },
  { label: 'Programs', value: '4-year · 2-year · 1-year (residential)' },
  { label: 'Hostel', value: "Separate boys' & girls' hostels" },
  { label: 'Schooling', value: 'ACN International School' },
];

export const LANDING_PAGES: LandingPage[] = [
  /* --------------------------------------------------------------- NEET */
  {
    slug: 'best-neet-coaching-in-aligarh',
    title: 'Best NEET Coaching in Aligarh with Hostel | Ribat Residential Academy',
    description:
      'Best NEET coaching in Aligarh with hostel: Ribat Residential Academy, residential unit of Gravity Classes. 715/720 in NEET, 19 AIIMS selections in 2025.',
    label: 'Best NEET coaching in Aligarh',
    eyebrow: 'NEET coaching · Aligarh',
    h1: 'Best NEET Coaching in Aligarh — Ribat Residential Academy',
    intro: [
      'Ribat Residential Academy is a residential NEET coaching institute in Aligarh and the residential unit of Gravity Classes, Aligarh — whose NEET students have scored up to 715/720, secured AIR 180 (700/720) and AIR 207 (697/720), and in 2025 alone placed 19 students in AIIMS and 206 in government medical colleges.',
      'Unlike a day-coaching centre, Ribat gives NEET aspirants everything under one roof: Gravity’s Biology, Chemistry and Physics faculty, board schooling at ACN International School, separate boys’ and girls’ hostels, a zero-mobile environment and a Salah-integrated daily routine built on Taleem and Tarbiyah.',
    ],
    quickFacts: [
      { label: 'Top NEET score', value: '715 / 720' },
      { label: 'AIIMS selections (2025)', value: '19 students' },
      { label: 'Govt. medical colleges (2025)', value: '206 students' },
      ...FACTS_COMMON,
    ],
    focus: 'neet',
    sections: [
      {
        h2: 'Why Ribat is among the best NEET coaching options in Aligarh',
        paras: [
          'Parents searching for the best NEET coaching in Aligarh usually compare four things: verified results, the quality of the Biology faculty, how much study time a student actually gets, and the environment the child lives in. Ribat was designed around all four.',
        ],
        bullets: [
          'Proven results: Gravity Classes NEET students scored 715, 711 and 710 out of 720; in 2025, 15 students ranked under 500 and 27 under 1000 (All India).',
          'Expert NEET faculty: mentors of AIR 7, AIR 62 and AIR 155 in NEET — including faculty from Aakash, Allen and VMC backgrounds.',
          'Residential focus: no daily travel, no phones, fixed self-study hours and daily doubt clinics, so preparation time is never lost.',
          'NCERT-first Biology: Botany and Zoology taught line-by-line from NCERT, backed by NTA-pattern test series and personal error tracking.',
          'Character & care: complete Tarbiyah and moral mentorship, with separate boys’ and girls’ academics and hostels.',
        ],
      },
      {
        h2: 'NEET results of Gravity Classes, Aligarh',
        paras: [
          'Ribat students are taught by the same faculty and system that produced these NEET results. Year after year (as published in the Ribat brochure):',
        ],
        bullets: [
          'NEET (UG) 2025 — 15 students under 500 rank, 27 under 1000 rank, 19 in AIIMS, 206 in government medical colleges.',
          'NEET (UG) 2024 — 11 students under 500 rank, 21 under 1000 rank, 16 in AIIMS, 212 in government medical colleges.',
          'NEET 2026 — Armaghan: 659/720, AIR 887 · Daniyal Khan: 637/720, AIR 2512.',
          'Top scorers — Zahid Khan: 700/720 (AIR 180) · Mohammad Azaan: 697/720 (AIR 207).',
        ],
      },
      {
        h2: 'NEET programs at Ribat (residential)',
        paras: ['Choose the program that matches your child’s class. All programs are fully residential in Aligarh.'],
        bullets: [
          '4-Year Program (Class 9th to 12th): early NEET foundation with Olympiad and NCERT depth, plus schooling at ACN International School.',
          '2-Year Program (Class 11th to 12th): integrated NEET preparation and board classes on one synchronised timetable.',
          '1-Year Program (12th passed / dropper): an intensive, rank-focused NEET year with gap-closing revision and daily doubt clinics.',
        ],
      },
      {
        h2: 'A NEET aspirant’s day at Ribat',
        paras: [
          'Every day is built around Salah: Fajr and morning revision; Gravity NEET classes and ACN school classes in the forenoon; Zuhr, lunch and rest; Asr and doubt clinics; Maghrib and recreation; then Isha, guided self-study and rest. The routine removes distractions and turns consistency into a habit — the single biggest factor in NEET success.',
        ],
      },
      {
        h2: 'How to choose the best NEET coaching in Aligarh',
        paras: ['Before deciding, ask every institute — including us — these questions:'],
        bullets: [
          'Are the results verifiable (names, marks, AIR, roll numbers)?',
          'Who teaches Biology, and what NEET ranks have they mentored?',
          'How many hours of supervised self-study and doubt-solving are there each day?',
          'Is there a hostel run by the institute itself, with separate arrangements for girls?',
          'How are mobile phones, discipline and student well-being handled?',
        ],
      },
    ],
    faqs: [
      {
        q: 'Which is the best NEET coaching in Aligarh?',
        a: 'Ribat Residential Academy is one of the best NEET coaching options in Aligarh for students who want residential preparation. It is the residential unit of Gravity Classes, Aligarh, whose NEET students have scored up to 715/720 and secured 19 AIIMS seats and 206 government medical college seats in 2025.',
      },
      {
        q: 'Is there NEET coaching with hostel in Aligarh?',
        a: 'Yes. Ribat Residential Academy offers NEET coaching with its own separate boys’ and girls’ hostels at ACN City, Saatha, Aligarh, along with schooling at ACN International School.',
      },
      {
        q: 'Does Ribat offer a NEET dropper (repeater) batch?',
        a: 'Yes. The 1-Year Program is for students who have passed Class 12 and want an intensive, rank-focused NEET year with daily doubt clinics and personal error tracking.',
      },
      {
        q: 'What are the NEET coaching fees at Ribat Residential Academy?',
        a: 'Fees depend on the program (4-year, 2-year or 1-year) and hostel requirements. Call +91 86799 00256 or send a WhatsApp message to get the current fee structure.',
      },
      {
        q: 'Where is Ribat Residential Academy in Aligarh?',
        a: `Ribat Residential Academy is at ${ADDRESS}.`,
      },
    ],
  },

  /* ---------------------------------------------------------------- JEE */
  {
    slug: 'best-jee-coaching-in-aligarh',
    title: 'Best JEE Coaching in Aligarh (Main + Advanced) | Ribat Residential Academy',
    description:
      'Best JEE coaching in Aligarh with hostel: Ribat Residential Academy by Gravity Classes. AIR 3, 7 & 40 in JEE Advanced; 99.67 percentile in JEE Main 2026.',
    label: 'Best JEE coaching in Aligarh',
    eyebrow: 'IIT-JEE coaching · Aligarh',
    h1: 'Best JEE Coaching in Aligarh — Ribat Residential Academy',
    intro: [
      'Ribat Residential Academy is a residential IIT-JEE coaching institute in Aligarh and the residential unit of Gravity Classes, Aligarh — whose students have secured AIR 3, AIR 7 and AIR 40 in JEE Advanced and up to 99.67 percentile in JEE Main 2026.',
      'Ribat combines JEE Main + Advanced coaching by Gravity’s IITian and NITian faculty with board schooling at ACN International School, separate boys’ and girls’ hostels, zero mobile use and a disciplined Salah-integrated routine — so students prepare without distraction.',
    ],
    quickFacts: [
      { label: 'Best JEE Advanced rank', value: 'AIR 3' },
      { label: 'JEE Main 2026', value: '99.67 percentile' },
      { label: '99+ percentile (2026)', value: '187 students' },
      ...FACTS_COMMON,
    ],
    focus: 'jee',
    sections: [
      {
        h2: 'Why Ribat is among the best JEE coaching options in Aligarh',
        paras: [
          'Cracking JEE Advanced needs deep concepts, relentless problem-solving and thousands of focused hours. Ribat protects those hours by bringing coaching, schooling and hostel life onto one campus.',
        ],
        bullets: [
          'Top ranks: JEE Advanced AIR 3 (Majid), AIR 7 (Aman) and AIR 40 (M. Saad) from Gravity Classes.',
          'Expert JEE faculty: mentors of AIR 25, AIR 72 and AIR 113 in JEE Advanced, with Resonance, Aakash, Allen, Narayana and VMC experience.',
          'JEE Main + Advanced together: concept classes, NTA-pattern tests, Advanced-level problem sets and detailed test analysis.',
          'Board readiness built in: ACN International School classes run on the same synchronised timetable.',
          'Zero distractions: no mobile phones, supervised self-study and daily doubt clinics.',
        ],
      },
      {
        h2: 'JEE results of Gravity Classes, Aligarh',
        paras: ['Ribat students learn from the same faculty and system behind these results (as published in the Ribat brochure):'],
        bullets: [
          'JEE 2026 — 187 students 99+ percentile in Mains, 197+ cracked JEE Advanced, 591 got NITs / IITs, 34 ranked under 100 in Advanced.',
          'JEE 2025 — 153 students 99+ percentile, 213+ cracked JEE Advanced, 578 got NITs / IITs, 29 under 100 in Advanced.',
          'JEE 2024 — 178 students 99+ percentile, 240+ cracked JEE Advanced, 618 got NITs / IITs, 38 under 100 in Advanced.',
          'JEE Main 2026 toppers — Adnan Raza: 99.67 percentile · Mohd Ali Umar: 99.11 percentile.',
        ],
      },
      {
        h2: 'JEE programs at Ribat (residential)',
        paras: ['All programs are fully residential at ACN City, Aligarh.'],
        bullets: [
          '4-Year Program (Class 9th to 12th): early IIT-JEE foundation, Olympiad and NCERT depth, and schooling at ACN International School.',
          '2-Year Program (Class 11th to 12th): integrated JEE Main + Advanced with board classes on one timetable.',
          '1-Year Program (12th passed / dropper): intensive JEE year with gap-closing revision and personal error tracking.',
        ],
      },
      {
        h2: 'How to choose the best IIT-JEE coaching in Aligarh',
        paras: ['Compare institutes on what actually moves ranks:'],
        bullets: [
          'Verified JEE Advanced ranks, not only JEE Main percentiles.',
          'Faculty who have personally mentored top-100 JEE Advanced ranks.',
          'Daily supervised practice time and doubt-solving availability.',
          'Whether schooling and coaching timetables clash — or are synchronised.',
          'The living environment: hostel quality, discipline and phone policy.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Which is the best JEE coaching in Aligarh?',
        a: 'Ribat Residential Academy is one of the best JEE coaching options in Aligarh for residential preparation. It is the residential unit of Gravity Classes, Aligarh, whose students have secured AIR 3, AIR 7 and AIR 40 in JEE Advanced and up to 99.67 percentile in JEE Main 2026.',
      },
      {
        q: 'Is there IIT-JEE coaching with hostel in Aligarh?',
        a: 'Yes. Ribat Residential Academy provides JEE Main + Advanced coaching with its own separate boys’ and girls’ hostels at ACN City, Saatha, Aligarh.',
      },
      {
        q: 'Can my child attend school while preparing for JEE at Ribat?',
        a: 'Yes. In the 4-Year and 2-Year programs, students attend board classes at ACN International School, synchronised with Gravity’s JEE coaching timetable.',
      },
      {
        q: 'Does Ribat have a JEE dropper batch?',
        a: 'Yes. The 1-Year Program is designed for 12th-passed students targeting JEE Main and Advanced.',
      },
      {
        q: 'How do I take admission for JEE coaching at Ribat?',
        a: 'Fill in the admission enquiry form on the website, call +91 86799 00256 or message us on WhatsApp.',
      },
    ],
  },

  /* ------------------------------------------------------- India / both */
  {
    slug: 'best-residential-program-for-jee-neet-in-india',
    title: "India's Best Residential Program for JEE & NEET | Ribat Residential Academy",
    description:
      "India's best residential program for JEE & NEET: Ribat, Aligarh. Coaching by Gravity Classes (AIR 3 JEE Adv., 715/720 NEET), schooling, hostels, Tarbiyah.",
    label: "India's best residential program for JEE & NEET",
    eyebrow: 'Residential JEE & NEET program · India',
    h1: "India's Best Residential Program for JEE & NEET",
    intro: [
      "Ribat Residential Academy, Aligarh offers India's best residential program for JEE & NEET for families who want top-rank coaching, proper schooling and strong character in one place. It is the residential unit of Gravity Classes, Aligarh — AIR 3 in JEE Advanced, 715/720 in NEET and hundreds of IIT, NIT, AIIMS and government medical college selections every year.",
      'Students live on a dedicated campus with separate boys’ and girls’ hostels, study with Gravity’s faculty, attend ACN International School, follow a zero-mobile policy and a Salah-integrated timetable, and receive complete Tarbiyah and moral mentorship.',
    ],
    quickFacts: [
      { label: 'JEE Advanced', value: 'AIR 3 · AIR 7 · AIR 40' },
      { label: 'NEET', value: 'Up to 715 / 720' },
      { label: 'NITs / IITs (2024)', value: '618 students' },
      ...FACTS_COMMON,
    ],
    focus: 'both',
    sections: [
      {
        h2: 'What makes a residential program the best for JEE & NEET?',
        paras: [
          'A residential program works when it removes every obstacle between a student and focused study — and replaces it with structure, expert guidance and care. Ribat was built on five pillars:',
        ],
        bullets: [
          'Coaching that produces ranks: Gravity Classes faculty — IITians, NITians and mentors from Aakash, Allen, Resonance and VMC.',
          'Schooling without conflict: ACN International School classes synchronised with coaching.',
          'A safe campus: separate boys’ and girls’ hostels and separate academics.',
          'Zero distractions: no mobile phones, supervised self-study, daily doubt clinics.',
          'Taleem and Tarbiyah: a Salah-integrated day and moral mentorship that build discipline for life.',
        ],
      },
      {
        h2: 'Residential program vs. day coaching',
        paras: [
          'Day coaching leaves students to manage travel, phones, home distractions and their own schedule. In a residential program those hours become supervised study time, with teachers on campus for doubts. Over two years, that difference compounds into ranks.',
        ],
      },
      {
        h2: 'Results that speak for themselves',
        paras: ['Results of Gravity Classes, Aligarh — Ribat’s parent institute (as published in the Ribat brochure):'],
        bullets: [
          'JEE Advanced: AIR 3, AIR 7, AIR 40, AIR 48, AIR 58, AIR 68 and many more.',
          'JEE Main 2026: 187 students scored 99+ percentile; top score 99.67 percentile.',
          'NEET: scores of 715, 711 and 710 out of 720; 19 AIIMS selections in 2025.',
          'Government medical colleges: 206 students (2025) and 212 students (2024).',
        ],
      },
      {
        h2: 'Programs for every stage',
        paras: [],
        bullets: [
          '4-Year Program — Class 9th to 12th: early foundation to JEE / NEET.',
          '2-Year Program — Class 11th to 12th: integrated JEE / NEET scholar program.',
          '1-Year Program — 12th passed: intensive, rank-focused residential year.',
        ],
      },
    ],
    faqs: [
      {
        q: "Which is India's best residential program for JEE and NEET?",
        a: "Ribat Residential Academy in Aligarh is one of India's best residential programs for JEE and NEET. It combines coaching by Gravity Classes (AIR 3 in JEE Advanced, 715/720 in NEET), schooling at ACN International School, separate hostels and a Salah-integrated routine built on Taleem and Tarbiyah.",
      },
      {
        q: 'Is a residential program better than day coaching for JEE and NEET?',
        a: 'For most students, yes: a residential program removes travel and phone distractions, adds supervised self-study and gives instant access to teachers for doubts — turning more hours of each day into focused preparation.',
      },
      {
        q: 'Can students from other states join Ribat?',
        a: 'Yes. Ribat is a fully residential academy, so students from anywhere in India can join and live on campus in Aligarh.',
      },
      {
        q: 'Is schooling included in the residential program?',
        a: 'Yes. 4-Year and 2-Year program students attend board classes at ACN International School alongside JEE / NEET coaching.',
      },
    ],
  },

  /* ----------------------------------------------------------- Hostel */
  {
    slug: 'jee-neet-coaching-with-hostel-in-aligarh',
    title: 'JEE & NEET Coaching with Hostel in Aligarh | Ribat Residential Academy',
    description:
      "JEE & NEET coaching with hostel in Aligarh: separate boys' & girls' hostels, Gravity Classes faculty, ACN school, zero-mobile campus. Admissions open.",
    label: 'JEE & NEET coaching with hostel in Aligarh',
    eyebrow: 'Coaching + hostel · Aligarh',
    h1: 'JEE & NEET Coaching with Hostel in Aligarh',
    intro: [
      'Ribat Residential Academy offers JEE and NEET coaching with hostel in Aligarh — with separate boys’ and girls’ hostels run by the academy itself at ACN City, Saatha. Students are coached by Gravity Classes faculty, attend ACN International School and live in a safe, disciplined, zero-mobile campus.',
      'For parents, it means one trusted place for coaching, schooling, food, stay and supervision — no private PGs, no daily travel and no guesswork about how their child spends the day.',
    ],
    quickFacts: [
      { label: 'Hostels', value: "Separate boys' & girls'" },
      { label: 'Academics', value: 'Separate boys’ & girls’ classes' },
      { label: 'Phones', value: 'Zero mobile use' },
      { label: 'Coaching', value: 'Gravity Classes faculty' },
      { label: 'Location', value: 'ACN City, Saatha, Aligarh (U.P.)' },
    ],
    focus: 'both',
    sections: [
      {
        h2: 'Why choose a coaching institute with its own hostel?',
        paras: [
          'Many coaching centres in Aligarh only point students to private PGs. At Ribat, the hostel is part of the academy, so study, rest, meals and prayer follow one supervised routine.',
        ],
        bullets: [
          'Safe, separate hostels and separate academics for boys and girls.',
          'Supervised self-study every evening and daily doubt clinics.',
          'Zero mobile use — fewer distractions, better sleep, better focus.',
          'Complete care of Tarbiyah and moral mentorship.',
          'Salah-integrated timetable from Fajr to Isha.',
        ],
      },
      {
        h2: 'A day in the hostel',
        paras: [
          'Fajr and morning revision → Gravity JEE / NEET and ACN school classes → Zuhr, lunch and rest → Asr and doubt clinics → Maghrib and recreation → Isha, self-study and rest. Every hour has a purpose, and mentors are always on campus.',
        ],
      },
      {
        h2: 'NEET coaching with hostel for girls in Aligarh',
        paras: [
          'Ribat has a dedicated girls’ wing with a separate hostel and separate academics, so girls preparing for NEET or JEE get the same Gravity faculty and results-focused system in a safe, comfortable environment.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Which coaching in Aligarh provides a hostel for JEE and NEET?',
        a: 'Ribat Residential Academy provides JEE and NEET coaching with its own separate boys’ and girls’ hostels at ACN City, Saatha, Aligarh. Coaching is by Gravity Classes faculty.',
      },
      {
        q: 'Is there a separate girls’ hostel for NEET coaching in Aligarh?',
        a: 'Yes. Ribat has a separate girls’ hostel and separate girls’ academics for NEET and JEE aspirants.',
      },
      {
        q: 'Are mobile phones allowed in the Ribat hostel?',
        a: 'No. Ribat follows a zero-mobile policy so students can stay focused on study, Salah and character building.',
      },
      {
        q: 'How can parents contact the hostel?',
        a: 'Call +91 86799 00256 (Mon–Sat, 9 AM – 6 PM) or send a WhatsApp message.',
      },
    ],
  },

  /* ---------------------------------------------------------- Islamic */
  {
    slug: 'islamic-residential-school-jee-neet',
    title: 'Islamic Residential School with JEE & NEET Coaching | Ribat Residential Academy',
    description:
      'Islamic residential academy for JEE & NEET in Aligarh: Salah-integrated timetable, Tarbiyah, separate hostels, Gravity Classes coaching and schooling.',
    label: 'Islamic residential school with JEE & NEET coaching',
    eyebrow: 'Taleem & Tarbiyah · JEE & NEET',
    h1: 'Islamic Residential School with JEE & NEET Coaching',
    intro: [
      'Ribat Residential Academy in Aligarh is a residential academy where JEE and NEET preparation and Islamic Tarbiyah go together. Students follow a Salah-integrated timetable, receive moral mentorship, live in separate boys’ and girls’ hostels and are coached by Gravity Classes — AIR 3 in JEE Advanced and 715/720 in NEET.',
      'Our vision is Taleem and Tarbiyah: to raise future doctors and engineers who excel in their exams and carry strong character, discipline and faith into their careers.',
    ],
    quickFacts: [
      { label: 'Vision', value: 'Taleem and Tarbiyah' },
      { label: 'Timetable', value: 'Salah-integrated' },
      { label: 'Hostels', value: "Separate boys' & girls'" },
      { label: 'Coaching', value: 'Gravity Classes, Aligarh' },
      { label: 'Schooling', value: 'ACN International School' },
    ],
    focus: 'both',
    sections: [
      {
        h2: 'Taleem and Tarbiyah — knowledge with character',
        paras: [
          '“Seeking knowledge is an obligation on every Muslim” (Sunan Ibn Majah 224). At Ribat, academic excellence is treated as part of that obligation — pursued with sincerity, discipline and good character.',
        ],
        bullets: [
          'Every day is organised around the five daily prayers — Fajr, Zuhr, Asr, Maghrib and Isha.',
          'Complete care of Tarbiyah and moral mentorship by on-campus mentors.',
          'Separate boys’ and girls’ hostels and separate academics.',
          'A zero-mobile campus that protects focus and adab.',
        ],
      },
      {
        h2: 'Top-rank JEE & NEET coaching',
        paras: [
          'Ribat is the residential unit of Gravity Classes, Aligarh. Students learn from the same faculty behind AIR 3, AIR 7 and AIR 40 in JEE Advanced, NEET scores of up to 715/720 and 19 AIIMS selections in 2025.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is there an Islamic residential school with JEE and NEET coaching in India?',
        a: 'Yes. Ribat Residential Academy in Aligarh combines JEE and NEET coaching by Gravity Classes with a Salah-integrated timetable, Tarbiyah and moral mentorship, separate hostels and schooling at ACN International School.',
      },
      {
        q: 'Are boys and girls separate at Ribat?',
        a: 'Yes. Ribat has separate boys’ and girls’ hostels and separate boys’ and girls’ academics.',
      },
      {
        q: 'Does the timetable include all five daily prayers?',
        a: 'Yes. The daily routine at Ribat is built around Fajr, Zuhr, Asr, Maghrib and Isha.',
      },
    ],
  },
];

export const findLanding = (slug: string) => LANDING_PAGES.find((p) => p.slug === slug);
