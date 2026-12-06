/**
 * "Proof" articles — one per landing page, one job each: answer the page's
 * exact search phrase better than anything else, with evidence.
 *
 * Rules: 300–500 words · the exact phrase 2–3 times, naturally · only facts
 * published on this site (Gravity Classes, Aligarh results from the Ribat
 * brochure, named toppers, faculty records). Never invent figures.
 */

export interface ProofArticle {
  /** The exact search phrase this article answers. */
  phrase: string;
  h2: string;
  paras: string[];
}

export const ARTICLES: Record<string, ProofArticle> = {
  'best-neet-coaching-in-aligarh': {
    phrase: 'best NEET coaching in Aligarh',
    h2: 'What actually makes the best NEET coaching in Aligarh? The proof.',
    paras: [
      'Every institute calls itself the best NEET coaching in Aligarh. The fair way to judge that claim is to ask for evidence a parent can check: named students, real marks, All India Ranks and the teachers behind them. Here is ours.',
      'Ribat Residential Academy is the residential unit of Gravity Classes, Aligarh, and our students are taught by the same faculty and system. That system has produced NEET scores of 715, 711 and 710 out of 720 — and twelve students who scored 690 or more. Zahid Khan scored 700/720 for AIR 180, and Mohammad Azaan scored 697/720 for AIR 207. In NEET 2026, Class 12 regular students Armaghan (659/720, AIR 887) and Daniyal Khan (637/720, AIR 2512) both credited “the constant support, guidance and motivation” of their teachers.',
      'Single toppers can be luck; consistency cannot. In NEET (UG) 2025, 15 students ranked under 500, 27 under 1000, 19 were selected in AIIMS and 206 reached government medical colleges. In 2024 the numbers were 11, 21, 16 and 212. Two years running, more than 200 government medical college seats — that is a system, not a coincidence.',
      'Results come from teachers. Our Biology faculty includes Abhishek Sir, mentor of NEET AIR 7 (ex Aakash, VMC); Mumtaz Sir, mentor of AIR 62; and Danish Sir, mentor of AIR 155 (ex Aakash, Allen). Our Centre Head, Danish Ahmad, has more than eight years of NEET teaching and has mentored AIR 155, 176, 180 and 187 across four years.',
      'Coaching alone is not enough at seventeen. NEET is won through thousands of focused hours, so Ribat removes everything that steals them: no daily travel, a zero-mobile campus, supervised evening self-study, daily doubt clinics and NCERT-first Biology backed by NTA-pattern tests. Students live in separate boys’ and girls’ hostels, attend school at ACN International School, and follow a Salah-integrated day with complete Tarbiyah and mentorship.',
      'So, which is the best NEET coaching in Aligarh for your child? Compare us on verifiable results, Biology faculty, daily study hours and the environment your child will live in. Then visit ACN City, Saatha, meet the teachers and decide for yourself — call or WhatsApp +91 86799 00256.',
    ],
  },

  'best-jee-coaching-in-aligarh': {
    phrase: 'best JEE coaching in Aligarh',
    h2: 'The proof behind the best JEE coaching in Aligarh',
    paras: [
      'Searching for the best JEE coaching in Aligarh usually produces a list of brand names. A better question is: which teachers in Aligarh have actually produced top JEE Advanced ranks, and can they show you the students? Here is the evidence behind Ribat Residential Academy, the residential unit of Gravity Classes, Aligarh.',
      'Start at the top. Majid secured AIR 3 in JEE Advanced, Aman AIR 7 and M. Saad AIR 40. They are three of 39 JEE Advanced rankers pictured on this website — seven of them inside the top 100 (AIR 3, 7, 40, 48, 58, 68 and 76) and 22 inside the top 500.',
      'Then look at depth, year after year. In JEE 2026, 187 students scored above the 99th percentile in JEE Main, more than 197 cracked JEE Advanced, 591 reached NITs and IITs and 34 ranked under 100 in Advanced. The 2025 figures were 153, 213, 578 and 29; in 2024, 178, 240, 618 and 38. In JEE Main 2026, Adnan Raza scored 99.67 percentile and Mohd Ali Umar 99.11 percentile. Adnan credited “the regular tests, detailed analysis and strong conceptual teaching”; Ali Umar, “the guidance, doubt sessions & the test series”.',
      'Behind those ranks are teachers who have done it before: Luv Sir (Mathematics, ex Resonance), mentor of JEE Advanced AIR 25; Sarfaraz Sir (Mathematics), mentor of AIR 72; Akbar Sir (Physics, ex Aakash and Narayana), mentor of AIR 113; and Pavan Sir (Chemistry, ex Allen), mentor of AIR 117. Academic leadership comes from Malik Sarfaraz, JEE Division Head and former Academic Head (Engineering) at Aakash Institute.',
      'What Ribat adds is time. JEE Advanced rewards hours of uninterrupted problem-solving, and a residential campus protects them: no commute, no phones, supervised self-study every evening, daily doubt clinics, and ACN International School classes synchronised with coaching so boards never clash with preparation. Separate boys’ and girls’ hostels and a Salah-integrated routine keep the day disciplined.',
      'If you are comparing institutes for the best JEE coaching in Aligarh, ask each one for named JEE Advanced ranks, the mentors who produced them and a typical student timetable. We will show you ours — visit ACN City, Saatha, or call +91 86799 00256.',
    ],
  },

  'best-residential-program-for-jee-neet-in-india': {
    phrase: 'best residential program for JEE and NEET',
    h2: "Why Ribat is India's best residential program for JEE and NEET — the evidence",
    paras: [
      'A residential program asks parents for their greatest trust: their child, for years, in someone else’s care. So the best residential program for JEE and NEET must prove three things — that it produces top ranks, that it builds the student as a person, and that it is safe. Here is how Ribat Residential Academy in Aligarh measures up.',
      'First, ranks. Ribat is the residential unit of Gravity Classes, Aligarh, and students are taught by the same faculty. That faculty’s students have secured AIR 3, AIR 7 and AIR 40 in JEE Advanced, scored up to 99.67 percentile in JEE Main 2026, and reached 715/720 in NEET. In 2024, 618 students reached NITs and IITs; in 2025, 19 were selected in AIIMS and 206 reached government medical colleges.',
      'Second, the structure that turns talent into ranks. Day coaching leaves a teenager to manage travel, a phone and an unstructured evening. At Ribat, those hours become supervised study: classes by IITian, NITian and senior mentors from Aakash, Allen, Resonance and VMC, daily doubt clinics, NTA-pattern tests and personal error tracking. Board classes at ACN International School run on the same synchronised timetable, so school and entrance preparation support each other instead of competing.',
      'Third, character and care. Our vision is Taleem and Tarbiyah — knowledge with character. Every day is organised around the five daily prayers, mentors provide complete moral guidance, mobile phones are not allowed, and boys and girls have separate hostels and separate academics. Our board brings medicine and academic leadership together, including Dr. Tasleem Banu (MBBS, MS — Obstetrics & Gynaecology) and Danish Ahmad, Centre Head, who has mentored NEET AIR 155, 176, 180 and 187.',
      'Programs start where your child is: a 4-year program from Class 9, a 2-year program for Classes 11–12, and a 1-year intensive program for 12th-passed students. Students from any state can join and live on campus.',
      'There are famous names in residential coaching. But if the best residential program for JEE and NEET is the one that combines proven ranks, synchronised schooling, a disciplined distraction-free day and genuine moral upbringing, Ribat was designed for exactly that. Visit ACN City, Saatha, Aligarh, or call +91 86799 00256.',
    ],
  },

  'jee-neet-coaching-with-hostel-in-aligarh': {
    phrase: 'JEE & NEET coaching with hostel in Aligarh',
    h2: 'Choosing JEE & NEET coaching with hostel in Aligarh: what parents should verify',
    paras: [
      'Many families looking for JEE & NEET coaching with hostel in Aligarh discover the same problem: the coaching centre teaches, but the “hostel” is a private PG down the road that nobody at the institute supervises. Study hours, meals, sleep, phone use and safety are left to chance. Ribat Residential Academy was built to close that gap.',
      'At Ribat the hostel is the academy. Students live on our own campus at ACN City, Saatha, with separate boys’ and girls’ hostels and separate boys’ and girls’ academics. The day is one supervised routine: Fajr and morning revision; Gravity JEE / NEET classes and ACN International School classes; Zuhr, lunch and rest; Asr and doubt clinics; Maghrib and recreation; Isha, guided self-study and rest. Mobile phones are not allowed, so evenings belong to study and sleep, not screens.',
      'A hostel only matters if the teaching is strong. Ribat is the residential unit of Gravity Classes, Aligarh, whose students have secured AIR 3, AIR 7 and AIR 40 in JEE Advanced and scored up to 715/720 in NEET. In 2025, 19 students were selected in AIIMS and 206 reached government medical colleges; in JEE 2026, 187 students scored above the 99th percentile in JEE Main. Ribat students learn from the same faculty — including mentors of NEET AIR 7 and JEE Advanced AIR 25.',
      'For girls preparing for NEET or JEE, Ribat has a dedicated girls’ wing with its own hostel and its own academics, the same faculty and the same results-focused system.',
      'Before choosing JEE & NEET coaching with hostel in Aligarh, ask every institute: Is the hostel run by the institute itself? Who supervises self-study at night? What is the phone policy? Are boys and girls separate? Can I see verified results? We welcome those questions — visit the campus or call +91 86799 00256 (Mon–Sat, 9 AM – 6 PM).',
    ],
  },

  'islamic-residential-school-jee-neet': {
    phrase: 'Islamic residential school with JEE & NEET coaching',
    h2: 'An Islamic residential school with JEE & NEET coaching — without compromise on either',
    paras: [
      'Muslim families often face a hard choice: a strong deen environment or top-rank JEE and NEET coaching. An Islamic residential school with JEE & NEET coaching should not force that choice — and at Ribat Residential Academy in Aligarh, it does not.',
      '“Seeking knowledge is an obligation on every Muslim” (Sunan Ibn Majah 224). Ribat is built on that principle, summed up in our vision: Taleem and Tarbiyah. The daily timetable is organised around the five prayers — Fajr and morning revision, classes in the forenoon, Zuhr and rest, Asr and doubt clinics, Maghrib and recreation, Isha and self-study. Boys and girls have separate hostels and separate academics, mobile phones are not allowed, and on-campus mentors provide complete Tarbiyah and moral guidance.',
      'The academics are equally serious. Ribat is the residential unit of Gravity Classes, Aligarh. Students of the same faculty have secured AIR 3, AIR 7 and AIR 40 in JEE Advanced and scored up to 715/720 in NEET. In 2025, 19 were selected in AIIMS and 206 reached government medical colleges; in 2024, 618 reached NITs and IITs. In NEET 2026, Armaghan scored 659/720 (AIR 887) and Daniyal Khan 637/720 (AIR 2512) as Class 12 regular students. Board schooling runs at ACN International School on a synchronised timetable, and programs begin from Class 9 (4-year), Class 11 (2-year) or after Class 12 (1-year).',
      'Faculty include mentors of NEET AIR 7 and JEE Advanced AIR 25, with experience at Aakash, Allen, Resonance and VMC. Leadership includes Danish Ahmad, Centre Head, whose stated vision is a residential environment that “combines academic excellence, disciplined campus life, and holistic student development”.',
      'If you are looking for an Islamic residential school with JEE & NEET coaching, judge us on both halves: ask about the daily Salah routine and Tarbiyah, and ask for named, verifiable results. Visit ACN City, Saatha, Aligarh, or call +91 86799 00256.',
    ],
  },
};
