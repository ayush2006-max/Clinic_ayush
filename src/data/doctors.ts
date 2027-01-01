export type DoctorSchedule = {
  /** Weekday morning sessions (1 = Monday … 6 = Saturday). */
  morning: number[];
  /** Weekday evening sessions (1 = Monday … 6 = Saturday). */
  evening: number[];
  /** Whether the doctor holds the Sunday morning session. */
  sundayMorning: boolean;
  /** Weekdays (1–6) on which online consultations are available. */
  online: number[];
};

export type Doctor = {
  slug: string;
  name: string;
  specialty: string;
  qualifications: string;
  experienceYears: number;
  shortBio: string;
  bio: string[];
  interests: string[];
  languages: string[];
  hoursSummary: string;
  onlineSummary: string;
  schedule: DoctorSchedule;
  /** Service slugs this doctor sees patients for (includes online-consultation). */
  services: string[];
};

export const doctors: Doctor[] = [
  {
    slug: 'dr-meera-rao',
    name: 'Dr. Meera Rao',
    specialty: 'General Physician & Diabetologist',
    qualifications: 'MBBS, MD (Internal Medicine)',
    experienceYears: 15,
    shortBio:
      'Treats everyday illness, diabetes, thyroid and blood pressure, with a focus on avoiding unnecessary medicines and tests.',
    bio: [
      'Dr. Meera Rao is a general physician with 15 years of experience. She joined Vatsalya in 2012 and has been practising in Jayanagar since then, seeing adults for everyday infections as well as long-term conditions such as diabetes, high blood pressure and thyroid disease.',
      'She is particular about explaining what a report actually means, when a medicine is needed, and when a repeat test can wait. Patients often come to her after a new diagnosis of diabetes or high blood pressure and stay with her for their regular reviews.',
    ],
    interests: [
      'Diabetes and pre-diabetes',
      'High blood pressure',
      'Thyroid disorders',
      'Fevers and infections',
      'Preventive health checkups',
    ],
    languages: ['English', 'Kannada', 'Hindi', 'Tulu'],
    hoursSummary: 'Mon–Sat, 8:00 am – 1:00 pm · Tue & Thu, 4:30 – 8:30 pm',
    onlineSummary: 'Tue & Thu, 5:00 – 7:00 pm',
    schedule: {
      morning: [1, 2, 3, 4, 5, 6],
      evening: [2, 4],
      sundayMorning: false,
      online: [2, 4],
    },
    services: [
      'general-medicine',
      'diabetes-hypertension',
      'preventive-health',
      'vaccination',
      'online-consultation',
    ],
  },
  {
    slug: 'dr-arjun-shenoy',
    name: 'Dr. Arjun Shenoy',
    specialty: 'General Physician',
    qualifications: 'MBBS, MD (General Medicine)',
    experienceYears: 11,
    shortBio:
      'Sees fevers, respiratory problems, stomach complaints and minor injuries. Also runs the Sunday morning clinic.',
    bio: [
      'Dr. Arjun Shenoy is a general physician with 11 years of experience. He treats common infections, asthma and COPD, stomach and liver complaints, and men’s health concerns.',
      'He handles dressings, injections and nebulisation at the clinic, and keeps a low threshold for referring patients who need hospital care. He also runs the Sunday morning clinic.',
    ],
    interests: [
      'Fever and infections',
      'Asthma and COPD',
      'Stomach and liver problems',
      'Minor procedures and dressings',
      'Men’s health',
    ],
    languages: ['English', 'Kannada', 'Hindi', 'Konkani'],
    hoursSummary: 'Mon–Sat, 4:30 – 8:30 pm · Sun, 9:00 am – 12:30 pm',
    onlineSummary: 'Mon, Wed & Fri, 6:00 – 8:00 pm',
    schedule: {
      morning: [],
      evening: [1, 2, 3, 4, 5, 6],
      sundayMorning: true,
      online: [1, 3, 5],
    },
    services: [
      'general-medicine',
      'diabetes-hypertension',
      'preventive-health',
      'vaccination',
      'online-consultation',
    ],
  },
  {
    slug: 'dr-nandini-iyer',
    name: 'Dr. Nandini Iyer',
    specialty: 'Consultant Paediatrician',
    qualifications: 'MBBS, DNB (Paediatrics)',
    experienceYears: 12,
    shortBio:
      'Newborn checks, growth and nutrition, childhood allergies and vaccinations for children and teenagers.',
    bio: [
      'Dr. Nandini Iyer is a consultant paediatrician with 12 years of experience. She looks after newborns, infants, school-age children and teenagers, for both routine checks and illness.',
      'Her main interests are early feeding and growth, childhood asthma and allergies, and making vaccination visits calm for children and parents. She follows the IAP immunisation schedule and writes down what is due next.',
    ],
    interests: [
      'Newborn and infant care',
      'Growth and nutrition',
      'Childhood asthma and allergies',
      'Vaccination',
      'Adolescent health',
    ],
    languages: ['English', 'Kannada', 'Hindi', 'Tamil'],
    hoursSummary: 'Mon–Sat, 8:00 am – 1:00 pm · Wed & Fri, 4:30 – 7:00 pm',
    onlineSummary: 'Wed & Fri, 5:00 – 7:00 pm',
    schedule: {
      morning: [1, 2, 3, 4, 5, 6],
      evening: [3, 5],
      sundayMorning: false,
      online: [3, 5],
    },
    services: ['pediatrics', 'vaccination', 'online-consultation'],
  },
  {
    slug: 'dr-kavitha-prasad',
    name: 'Dr. Kavitha Prasad',
    specialty: 'Consultant Obstetrician & Gynaecologist',
    qualifications: 'MBBS, MS (Obstetrics & Gynaecology)',
    experienceYears: 14,
    shortBio:
      'Periods, PCOS, contraception, pregnancy care and menopause, with time to discuss the options.',
    bio: [
      'Dr. Kavitha Prasad is an obstetrician and gynaecologist with 14 years of experience. She sees women for menstrual problems, PCOS, infections, contraception and menopausal symptoms.',
      'She also provides routine antenatal care for low-risk pregnancies and postnatal reviews. When a pregnancy needs specialist or newborn intensive care, she refers early to a hospital with those facilities.',
    ],
    interests: [
      'Menstrual problems and PCOS',
      'Contraception counselling',
      'Routine antenatal and postnatal care',
      'Vaginal discharge and urinary infections',
      'Menopause',
    ],
    languages: ['English', 'Kannada', 'Hindi', 'Tamil'],
    hoursSummary: 'Tue, Thu & Sat, 10:00 am – 1:00 pm · Tue & Thu, 5:00 – 7:30 pm',
    onlineSummary: 'Tue & Thu, 5:00 – 7:00 pm',
    schedule: {
      morning: [2, 4, 6],
      evening: [2, 4],
      sundayMorning: false,
      online: [2, 4],
    },
    services: ['womens-health', 'online-consultation'],
  },
];

export const doctorBySlug = (slug: string): Doctor | undefined =>
  doctors.find((doctor) => doctor.slug === slug);

export const doctorName = (slug: string): string =>
  slug === 'any' ? 'Any available doctor' : doctorBySlug(slug)?.name ?? slug;
