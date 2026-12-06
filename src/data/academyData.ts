export const IMG = {
  foundation: '/images/prog-foundation.webp',
  jeeNeet: '/images/prog-jee-neet.webp',
  target: '/images/prog-target.webp',
  library: '/images/vision-library.webp',
  campusLife: '/images/campus-life.webp',
  counselling: '/images/admissions-counselling.webp',
  aspire: '/images/aspire.webp',
  aspireAlt: '/images/aspire-alt.webp',
  studyPair: '/images/study-pair.webp',
  girls: '/images/girls-study.webp',
} as const;

export const ACADEMY = {
  name: 'Ribat Residential Academy',
  short: 'Ribat',
  unitLine: 'A Residential Unit of Gravity Classes',
  mainTheme: "India's best residential program for JEE & NEET",
  schooling: 'ACN International School',
  vision: 'Taleem and Tarbiyah',
  city: 'Aligarh, Uttar Pradesh',
  address: 'ACN City, New Kasimpur Power House Colony Road, Saatha, Aligarh, U.P. 202127',
  site: 'https://ribatresidentialacademy.com',
  phone: '+91 86799 00256',
  email: 'ribatresidentialacademy@gmail.com',
  hours: 'Mon – Sat · 9:00 AM – 6:00 PM',
  instagram: 'https://www.instagram.com/ribat_residential_academy/',
  /** Official profiles — emitted as schema.org sameAs so Google links them to the academy. */
  sameAs: ['https://www.instagram.com/ribat_residential_academy/'],
} as const;

const WHATSAPP_MESSAGE =
  'Assalamu Alaikum! I am interested in admission at Ribat Residential Academy, Aligarh. ' +
  'Please share details about the programs, fees and the admission process. JazakAllah Khair.';

/** Call + WhatsApp links for the academy number. */
export const CONTACT = {
  phone: '+91 86799 00256',
  tel: 'tel:+918679900256',
  whatsapp: `https://wa.me/918679900256?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
} as const;

export const NAV_LINKS = [
  { label: 'Programs', href: '#programs' },
  { label: 'Results', href: '#results' },
  { label: 'Faculty', href: '#faculty' },
  { label: 'Vision', href: '#vision' },
  { label: 'Daily rhythm', href: '#rhythm' },
  { label: 'Admissions', href: '#admissions' },
] as const;

/** Extra links shown only in the mobile menu. */
export const MORE_LINKS = [
  { label: 'Schooling', href: '#schooling' },
  { label: 'Campus life', href: '#features' },
  { label: 'FAQ', href: '#faq' },
] as const;

export interface Program {
  id: string;
  grades: string;
  years: string;
  unit: string;
  label: string;
  track: string;
  note: string;
  points: string[];
}

export const PROGRAMS: Program[] = [
  {
    id: '4-year',
    grades: '9th to 12th',
    years: '4',
    unit: 'yr',
    label: '4-Year Program',
    track: 'Early foundation to JEE / NEET',
    note: 'Schooling at ACN International School',
    points: ['Concepts from Class 9', 'Olympiad & NCERT depth', 'Board + entrance, together'],
  },
  {
    id: '2-year',
    grades: '11th to 12th',
    years: '2',
    unit: 'yr',
    label: '2-Year Program',
    track: 'Integrated JEE / NEET scholar',
    note: 'Schooling at ACN International School',
    points: ['One synchronised timetable', 'NTA-pattern test series', 'Board readiness built in'],
  },
  {
    id: '1-year',
    grades: '12th passed',
    years: '1',
    unit: 'yr',
    label: '1-Year Program',
    track: 'Intensive rank-focused year',
    note: 'Full-time residential focus',
    points: ['Gap-closing revision', 'Daily doubt clinics', 'Personal error tracking'],
  },
];

export const KEY_FEATURES = [
  'Separate Boys and Girls Hostel',
  '0 Mobile Use Allowed',
  'Separate Boys and Girls Academics',
  'Complete care of Tarbiyah and Morals Mentorship',
  'Salah Integrated Timetable',
] as const;

/**
 * FAQ — written around what parents actually search for. Shown on the page
 * and emitted as FAQPage structured data. Keep answers factual.
 */
export const FAQS: { q: string; a: string }[] = [
  {
    q: 'Which is the best residential program for JEE and NEET in India?',
    a: "Ribat Residential Academy in Aligarh offers one of India's best residential programs for JEE and NEET. It is the residential unit of Gravity Classes, Aligarh — whose students have secured AIR 3 in JEE Advanced and 715/720 in NEET — and combines expert JEE / NEET coaching, schooling at ACN International School, separate boys' and girls' hostels and a Salah-integrated daily timetable built on Taleem and Tarbiyah.",
  },
  {
    q: 'What is Ribat Residential Academy?',
    a: 'Ribat Residential Academy is a residential JEE and NEET academy in Aligarh, Uttar Pradesh, and a residential unit of Gravity Classes. Students live on campus, study with the Gravity faculty, attend school at ACN International School and follow a disciplined routine focused on academic excellence and moral upbringing (Tarbiyah).',
  },
  {
    q: 'Where is Ribat Residential Academy located?',
    a: 'Ribat Residential Academy is located at ACN City, New Kasimpur Power House Colony Road, Saatha, Aligarh, Uttar Pradesh 202127, India.',
  },
  {
    q: 'Which residential programs does Ribat offer for JEE and NEET?',
    a: 'Ribat offers three residential programs: a 4-Year Program for Classes 9th to 12th (early foundation to JEE / NEET), a 2-Year Program for Classes 11th to 12th (integrated JEE / NEET with board classes), and a 1-Year Program for 12th-passed students (an intensive, rank-focused year).',
  },
  {
    q: 'What are the results of Ribat and Gravity Classes in JEE and NEET?',
    a: 'Students of Gravity Classes, Aligarh — the institute behind Ribat — have achieved AIR 3, AIR 7 and AIR 40 in JEE Advanced, up to 99.67 percentile in JEE Main and up to 715/720 in NEET. In 2024, 618 students got NITs / IITs, and in 2025, 206 students got government medical colleges.',
  },
  {
    q: 'Is there a separate hostel for girls at Ribat Residential Academy?',
    a: "Yes. Ribat has separate boys' and girls' hostels and separate boys' and girls' academics, with complete care of Tarbiyah and moral mentorship for every student.",
  },
  {
    q: 'Is schooling included in the Ribat residential program?',
    a: 'Yes. In the 4-Year and 2-Year programs, students attend board classes at ACN International School while preparing for JEE / NEET with Gravity, on one synchronised timetable.',
  },
  {
    q: 'Are mobile phones allowed at Ribat?',
    a: 'No. Ribat follows a zero-mobile policy so that students stay focused on their studies, Salah and character building.',
  },
  {
    q: 'How do I apply for admission to Ribat Residential Academy?',
    a: 'Fill in the admission enquiry form on this website, call +91 86799 00256, or message us on WhatsApp. Our team will guide you on programs, fees and the admission process.',
  },
];

export interface RhythmSlot {
  id: string;
  prayer: string;
  time: string;
  title: string;
  gradient: string;
  orb: { x: string; y: string; color: string; moon?: boolean };
  stars?: boolean;
}

export const DAILY_RHYTHM: RhythmSlot[] = [
  {
    id: 'fajr',
    prayer: 'Fajr',
    time: 'Dawn',
    title: 'Fajr & morning revision',
    gradient: 'linear-gradient(180deg,#1b2350 0%,#5b4a8a 45%,#f2a98a 100%)',
    orb: { x: '50%', y: '88%', color: '#ffd7a8' },
  },
  {
    id: 'classes',
    prayer: 'Taleem',
    time: 'Forenoon',
    title: 'Gravity JEE / NEET & ACN classes',
    gradient: 'linear-gradient(180deg,#6fb6ff 0%,#bfe3ff 60%,#f6fbff 100%)',
    orb: { x: '30%', y: '30%', color: '#fff6c8' },
  },
  {
    id: 'zuhr',
    prayer: 'Zuhr',
    time: 'Midday',
    title: 'Zuhr, lunch & rest',
    gradient: 'linear-gradient(180deg,#2f8cff 0%,#8fd0ff 70%,#e8f6ff 100%)',
    orb: { x: '50%', y: '18%', color: '#fffbe0' },
  },
  {
    id: 'asr',
    prayer: 'Asr',
    time: 'Afternoon',
    title: 'Asr & doubt clinics',
    gradient: 'linear-gradient(180deg,#f3b14b 0%,#f6d58a 55%,#fff1cf 100%)',
    orb: { x: '72%', y: '42%', color: '#fff3c4' },
  },
  {
    id: 'maghrib',
    prayer: 'Maghrib',
    time: 'Sunset',
    title: 'Maghrib & recreation',
    gradient: 'linear-gradient(180deg,#3a1030 0%,#8e1b1d 45%,#f28a3c 100%)',
    orb: { x: '50%', y: '82%', color: '#ffc27a' },
  },
  {
    id: 'isha',
    prayer: 'Isha',
    time: 'Night',
    title: 'Isha, self-study & rest',
    gradient: 'linear-gradient(180deg,#05070f 0%,#0b1a33 60%,#14304a 100%)',
    orb: { x: '70%', y: '28%', color: '#f4f1e4', moon: true },
    stars: true,
  },
];

/* ------------------------------------------------------------------
 * Gravity results & faculty — sourced from gravityclassesaligarh.com.
 * Figures are read from Gravity's result posters (the page captions on
 * Gravity's results page are mismatched). Posters are shown as-is.
 * ------------------------------------------------------------------ */

export type ResultMetric =
  | { kind: 'air'; value: number }
  | { kind: 'percentile'; value: number }
  | { kind: 'score'; value: number; outOf: number }
  | { kind: 'rank'; value: number };

export interface GravityResult {
  id: string;
  name: string;
  exam: string;
  metric: ResultMetric;
  detail: string;
  poster: string;
  star?: boolean;
}

export const GRAVITY_RESULTS: GravityResult[] = [
  {
    id: 'zahid-khan',
    name: 'Zahid Khan',
    exam: 'NEET',
    metric: { kind: 'air', value: 180 },
    detail: '700 / 720 marks',
    poster: '/images/poster-zahid-khan.webp',
  },
  {
    id: 'mohammad-azaan',
    name: 'Mohammad Azaan',
    exam: 'NEET',
    metric: { kind: 'air', value: 207 },
    detail: '697 / 720 marks',
    poster: '/images/poster-mohammad-azaan.webp',
  },
  {
    id: 'armaghan',
    name: 'Armaghan',
    exam: 'NEET 2026',
    metric: { kind: 'air', value: 887 },
    detail: '659 / 720 marks',
    poster: '/images/poster-armaghan.webp',
  },
  {
    id: 'adnan-raza',
    name: 'Adnan Raza',
    exam: 'JEE Main 2026',
    metric: { kind: 'percentile', value: 99.67 },
    detail: 'Aligarh JEE Main toppers',
    poster: '/images/poster-adnan-raza.webp',
  },
  {
    id: 'mohd-ali-umar',
    name: 'Mohd Ali Umar',
    exam: 'JEE Main 2026',
    metric: { kind: 'percentile', value: 99.11 },
    detail: 'Aligarh JEE Main toppers',
    poster: '/images/poster-mohd-ali-umar.webp',
  },
  {
    id: 'yusuf',
    name: 'Yusuf',
    exam: 'NEET 2025',
    metric: { kind: 'score', value: 625, outOf: 720 },
    detail: 'NEET score',
    poster: '/images/poster-yusuf.webp',
  },
  {
    id: 'samara-firdaus',
    name: 'Samara Firdaus',
    exam: 'Class XI Entrance 2024',
    metric: { kind: 'rank', value: 1 },
    detail: 'Multi-olympiad achiever',
    poster: '/images/poster-samara-firdaus.webp',
    star: true,
  },
];

/* ---------- Results from the Ribat brochure (8-pager PDF) ---------- */

export interface Topper {
  id: string;
  name: string;
  exam: string;
  /** Big figure on the card, e.g. "99.67" or "659/720". */
  score: string;
  scoreLabel: string;
  /** Optional second line, e.g. "AIR 887". */
  rank?: string;
  roll: string;
  photo: string;
  quote: string;
  tone: 'lime' | 'green';
}

/** 2026 toppers with their own words, typed from their handwritten notes. */
export const TOPPERS_2026: Topper[] = [
  {
    id: 'adnan-raza',
    name: 'Adnan Raza',
    exam: 'JEE Main 2026',
    score: '99.67',
    scoreLabel: 'Percentile',
    roll: 'UP120302791',
    photo: '/images/results/topper-adnan-raza.webp',
    quote:
      'I secured 99.6 percentile in Joint Entrance Examination Main 2026 (Phase 1) and I sincerely thank Gravity Classes, Aligarh for their guidance and support. The regular tests, detailed analysis and strong conceptual teaching helped me improve consistently. The faculty’s motivation and disciplined environment played a key role in my success. I’m truly grateful for their mentorship throughout my preparation journey.',
    tone: 'lime',
  },
  {
    id: 'mohd-ali-umar',
    name: 'Mohd Ali Umar',
    exam: 'JEE Main 2026',
    score: '99.11',
    scoreLabel: 'Percentile',
    roll: 'UP120301776',
    photo: '/images/results/topper-mohd-ali-umar.webp',
    quote:
      'I got 99.11 percentile in JEE Main 2026. I studied at Gravity Classes, Aligarh and the guidance, doubt sessions & the test series helped me a lot. Thank you to all my teachers and the Gravity team.',
    tone: 'lime',
  },
  {
    id: 'armaghan',
    name: 'Armaghan',
    exam: 'NEET 2026',
    score: '659/720',
    scoreLabel: 'Marks',
    rank: 'AIR 887',
    roll: '4420102168',
    photo: '/images/results/topper-armaghan.webp',
    quote:
      'I am Armaghan, a Class 12 regular student at Gravity Classes, Aligarh. I scored 659/720 in NEET and secured AIR 887. With the constant support, guidance and motivation of my teachers — I am truly grateful to Gravity Classes for believing in me and helping me turn my hard work into this achievement.',
    tone: 'green',
  },
  {
    id: 'daniyal-khan',
    name: 'Daniyal Khan',
    exam: 'NEET 2026',
    score: '637/720',
    scoreLabel: 'Marks',
    rank: 'AIR 2512',
    roll: '4408412061',
    photo: '/images/results/topper-daniyal-khan.webp',
    quote:
      'I am Daniyal, a Class 12 regular student at Gravity Classes, Aligarh. I scored 637/720 in NEET and secured AIR 2512. With the constant support, guidance and motivation of my teachers — I am truly grateful to Gravity Classes for believing in me and helping me turn my hard work into this achievement.',
    tone: 'green',
  },
];

export interface JeeAdvAchiever {
  rank: number;
  name?: string;
  /** Marked with an asterisk in the brochure. */
  star?: boolean;
  note?: string;
}

const STARRED_JEE_ADV = new Set([7, 40, 48, 68, 150, 177, 348]);
const jeeAdv = (rank: number, extra: Partial<JeeAdvAchiever> = {}): JeeAdvAchiever => ({
  rank,
  star: STARRED_JEE_ADV.has(rank),
  ...extra,
});

/** Top three are shown large, the rest in a grid — sorted by rank. */
export const JEE_ADV_TOP: JeeAdvAchiever[] = [
  jeeAdv(3, { name: 'Majid' }),
  jeeAdv(7, { name: 'Aman' }),
  jeeAdv(40, { name: 'M. Saad' }),
];
export const JEE_ADV_ACHIEVERS: JeeAdvAchiever[] = [
  48, 58, 68, 76, 150, 177, 194, 244, 246, 264, 266, 284, 337, 348, 453, 466, 493, 494, 497, 513, 515, 523,
  725, 806, 809, 829, 857, 884, 903, 940, 979, 1018, 1025, 1104, 1121, 1129,
].map((r) => jeeAdv(r, r === 76 ? { note: 'Gen-EWS' } : {}));
export const jeeAdvPhoto = (rank: number) => `/images/results/jee-adv-air-${rank}.webp`;

/** NEET achievers by marks out of 720 (photo order follows the brochure). */
export const NEET_ACHIEVERS = [715, 711, 710, 705, 705, 700, 697, 695, 692, 690, 690, 690].map((marks, i) => ({
  marks,
  photo: `/images/results/neet-${marks}-${i + 1}.webp`,
}));
/** More NEET selections pictured in the brochure without marks. */
export const NEET_MORE = Array.from({ length: 14 }, (_, i) => `/images/results/neet-more-${i + 1}.webp`);

export interface LegacyYear {
  year: string;
  items: string[];
}

export const LEGACY_JEE: LegacyYear[] = [
  {
    year: '2026',
    items: [
      'Mains — 187 students got 99+ percentile',
      'Adv. — over 197 students cracked JEE Advanced',
      '591 students got NITs / IITs',
      '34 students got rank under 100 in JEE Advanced',
    ],
  },
  {
    year: '2025',
    items: [
      'Mains — 153 students got 99+ percentile',
      'Adv. — over 213 students cracked JEE Advanced',
      '578 students got NITs / IITs',
      '29 students got rank under 100 in JEE Advanced',
    ],
  },
  {
    year: '2024',
    items: [
      'Mains — 178 students scored 99+ percentile',
      'Adv. — over 240 students cracked JEE Advanced',
      '618 students got NITs / IITs',
      '38 students got rank under 100 in JEE Advanced',
    ],
  },
];

/** NEET (UG) 2026 is marked "No Data" in the brochure, so it is left out. */
export const LEGACY_NEET: LegacyYear[] = [
  {
    year: '2025',
    items: [
      '15 students scored under 500 rank',
      '27 students scored under 1000 rank',
      '19 students selected in AIIMS',
      '206 students got government medical colleges',
    ],
  },
  {
    year: '2024',
    items: [
      '11 students scored under 500 rank',
      '21 students scored under 1000 rank',
      '16 students selected in AIIMS',
      '212 students got government medical colleges',
    ],
  },
];

export const STAR_ACHIEVEMENTS = [
  { label: 'NSEB – INBO selection', note: 'Only candidate from Aligarh district' },
  { label: 'NSTSE National', note: 'Under 100 rank, national level' },
  { label: 'NSEB qualified', note: '1st stage in Class 10' },
  { label: 'NSO Olympiad', note: '2nd level (2025)' },
  { label: 'NSEC qualified', note: '1st level (2026)' },
];

/* ---------------------------- Leadership ---------------------------- */

export interface BoardMember {
  id: string;
  name: string;
  title: string;
  current: string;
  photo: string;
  summary: string;
  stats: { value: string; label: string }[];
  results?: { air: number; year: string }[];
  sections: { heading: string; items: { title: string; meta?: string }[] }[];
  vision?: string;
}

export const BOARD: BoardMember[] = [
  {
    id: 'tasleem-banu',
    name: 'Dr. Tasleem Banu',
    title: 'MBBS · MS (Obstetrics & Gynaecology)',
    current: 'Consultant, RG Medical College & Hospital, Aligarh',
    photo: '/images/board-tasleem-banu.webp',
    summary:
      'A practising obstetrician and gynaecologist trained at ANIIMS, Port Blair and JNMCH, AMU — bringing a doctor’s perspective to the journey of every future medico at Ribat.',
    stats: [
      { value: 'MBBS', label: 'ANIIMS, Port Blair' },
      { value: 'MS', label: 'JNMCH, AMU' },
    ],
    sections: [
      {
        heading: 'Education',
        items: [
          { title: 'MS — Obstetrics & Gynaecology', meta: 'JNMCH, AMU, Aligarh · 2022 batch' },
          { title: 'MBBS', meta: 'ANIIMS, Port Blair · 2015 batch' },
        ],
      },
      {
        heading: 'Experience',
        items: [
          { title: 'Consultant', meta: 'RG Medical College & Hospital, Aligarh · Current' },
          { title: 'Consultant', meta: 'Chandan Hospital, Lucknow · Former' },
          { title: 'Senior Resident', meta: 'FH Medical College, Tundla, Agra · Former' },
        ],
      },
    ],
  },
  {
    id: 'malik-sarfaraz',
    name: 'Malik Sarfaraz',
    title: 'Academic Leader · Strategic Planner',
    current: 'JEE Division Head · Project Head, Gravity Residential Programme',
    photo: '/images/board-malik-sarfaraz.webp',
    summary:
      'An education leader who connects classroom-level academic delivery with the systems that grow an institution — academic planning, faculty coordination, admissions and operations.',
    stats: [
      { value: '10+', label: 'Centres developed' },
      { value: '20+', label: 'Team members led' },
      { value: '1,000+', label: 'Students reached' },
    ],
    sections: [
      {
        heading: 'Education',
        items: [
          // TODO(confirm): Ph.D. status (completed / awarded / enrolled) before publishing.
          { title: 'Ph.D. — Engineering Mathematics', meta: 'IIT Kanpur' },
          { title: 'M.Tech — Mechanical Engineering', meta: 'Aligarh Muslim University · 2018' },
          { title: 'B.Tech — Mechanical Engineering', meta: 'Aligarh Muslim University · 2015 · Third topper of the batch' },
        ],
      },
      {
        heading: 'Experience',
        items: [
          { title: 'Project Head — Gravity Residential Programme', meta: 'Present' },
          { title: 'JEE Division Head & Gravity Centre Leadership', meta: '2023 – Present' },
          { title: 'Academic Head — Engineering, Aakash Institute', meta: '2018 – 2023' },
          { title: 'Academic Head & Head of Mathematics', meta: '2015 – 2018' },
        ],
      },
    ],
    vision:
      'To contribute to a scalable education network known for academic quality, dependable operations, strong institutional partnerships and financially sustainable growth.',
  },
  {
    id: 'danish-ahmad',
    name: 'Danish Ahmad',
    title: 'Centre Head · Academic Leader · Botany Faculty',
    current: 'Residential Campus — Academic & Operations Lead',
    photo: '/images/board-danish-ahmad.webp',
    summary:
      'An experienced education professional with a strong background in Biology (Botany) and a proven track record of mentoring students to top results in NEET.',
    stats: [
      { value: '8+', label: 'Years of experience' },
      { value: '100+', label: 'Medicos produced' },
    ],
    results: [
      { air: 155, year: '2022' },
      { air: 176, year: '2019' },
      { air: 180, year: '2021' },
      { air: 187, year: '2023' },
    ],
    sections: [
      {
        heading: 'Academic expertise',
        items: [
          { title: 'Botany — NEET (specialization)' },
          { title: 'Biology — Classes 11th & 12th' },
          { title: 'NEET & JEE academic planning' },
          { title: 'Foundation programs — Classes 8th, 9th & 10th' },
          { title: 'AMU Class 11th entrance preparation' },
          { title: 'Academic content & assessment development' },
        ],
      },
      {
        heading: 'Key responsibilities',
        items: [
          { title: 'Academic planning & execution' },
          { title: 'Faculty leadership' },
          { title: 'Residential campus administration' },
          { title: 'Student performance & mentoring' },
          { title: 'Discipline & student welfare' },
          { title: 'Operations & compliance' },
        ],
      },
    ],
    vision:
      'To build a residential learning environment that combines academic excellence, disciplined campus life, and holistic student development for top results in NEET and JEE.',
  },
];

/* ------------------------------ Faculty ----------------------------- */

export type Subject = 'Physics' | 'Chemistry' | 'Biology' | 'Mathematics';

export interface FacultyMember {
  id: string;
  name: string;
  subject: Subject;
  /** Former institutes, e.g. "Ex Aakash, Narayana". */
  former?: string;
  mentorOf: { air: string; exam: string };
  photo: string;
}

const fac = (
  name: string,
  subject: Subject,
  former: string | undefined,
  air: string,
  exam: string,
  file: string,
): FacultyMember => ({ id: file, name, subject, former, mentorOf: { air, exam }, photo: `/images/faculty-${file}.webp` });

/** Academic team as listed in the Ribat brochure, grouped by subject. */
export const FACULTY: FacultyMember[] = [
  fac('Akbar Sir', 'Physics', 'Ex Aakash, Narayana', '113', 'JEE Advanced', 'akbar-kamal'),
  fac('Danish Sir', 'Physics', undefined, '245', 'NEET', 'danish-physics'),
  fac('Uzzam Sir', 'Physics', 'Ex VMC', '43', 'MVPP', 'uzzam'),
  fac('Pavan Sir', 'Chemistry', 'Ex Allenite', '117', 'JEE Advanced', 'pavan'),
  fac('Agrim Sir', 'Chemistry', 'Ex Aakashian', '63', 'NEET', 'agrim-singhal'),
  fac('Warda Sultan', 'Chemistry', 'Ex Gravity Lucknow', '823', 'NEET', 'warda-sultan'),
  fac('Mumtaz Sir', 'Biology', 'Ex Gravity Lucknow', '62', 'NEET', 'mumtaz'),
  fac('Danish Sir', 'Biology', 'Ex Aakashian, Allen', '155', 'NEET', 'danish-biology'),
  fac('Abhishek Sir', 'Biology', 'Ex Aakash, VMC', '07', 'NEET', 'abhishek'),
  fac('Luv Sir', 'Mathematics', 'Ex Resonance', '25', 'JEE Advanced', 'luv-yadav'),
  fac('Subhan Sir', 'Mathematics', 'Ex Aakashian', '763', 'JEE Advanced', 'subhan-raza'),
  fac('Sarfaraz Sir', 'Mathematics', 'Ex Aakashian', '72', 'JEE Advanced', 'sarfaraz'),
];
