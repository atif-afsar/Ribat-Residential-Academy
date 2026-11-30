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
  unitLine: 'A Residential Unit of Gravity',
  mainTheme: "India's best residential program for JEE & NEET",
  schooling: 'ACN International School',
  vision: 'Taleem and Tarbiyah',
  city: 'Aligarh, Uttar Pradesh',
  phone: '+91 86799 00256',
  email: 'admissions@ribatacademy.in',
  hours: 'Mon – Sat · 9:00 AM – 6:00 PM',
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
    exam: 'NEET',
    metric: { kind: 'air', value: 887 },
    detail: 'NEET topper',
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

export interface FacultyMember {
  id: string;
  name: string;
  years: number;
  photo: string;
}

const fac = (name: string, years: number, file: string): FacultyMember => ({
  id: file,
  name,
  years,
  photo: `/images/faculty-${file}.webp`,
});

/** Sorted by experience (most senior first). Board members are listed separately. */
export const FACULTY: FacultyMember[] = [
  fac('Afsahul Huda', 33, 'afsarul-huda'),
  fac('Akbar Kamal', 20, 'akbar-kamal'),
  fac('Mayank Tiwari', 10, 'mayank-tiwari'),
  fac('Mohd. Mumtaz', 10, 'mohd-mumtaz'),
  fac('Luv Yadav', 8, 'luv-yadav'),
  fac('Subhan Raza', 8, 'subhan-raza'),
  fac('Agrim Singhal', 7, 'agrim-singhal'),
  fac('Nikhil Yadav', 7, 'nikhil-yadav'),
  fac('Saima Khan', 5, 'saima-khan'),
];
