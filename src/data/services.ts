export type ServiceSection = {
  heading: string;
  body?: string;
  bullets?: string[];
  link?: { label: string; href: string };
};

export type ServiceFaq = {
  question: string;
  answer: string;
};

export type Service = {
  slug: string;
  name: string;
  selectLabel: string;
  icon: string;
  shortDescription: string;
  pageTitle: string;
  metaDescription: string;
  intro: string;
  feeNote: string;
  doctors: string[];
  sections: ServiceSection[];
  emergency?: { title: string; text: string };
  faqs: ServiceFaq[];
};

export const services: Service[] = [
  {
    slug: 'general-medicine',
    name: 'General Medicine',
    selectLabel: 'General medicine',
    icon: 'stethoscope',
    shortDescription:
      'Fevers, infections, blood pressure, thyroid and everyday health problems for adults.',
    pageTitle: 'General Medicine in Jayanagar, Bengaluru',
    metaDescription:
      'General physicians in Jayanagar 3rd Block, Bengaluru for fever, infections, blood pressure, thyroid and everyday health problems. Book an appointment at Vatsalya Family Clinic.',
    intro:
      'General medicine is the first stop for most health problems. Our physicians examine you, review any medicines you already take, and decide whether you need tests, treatment or a specialist referral.',
    feeNote: '₹600 new consultation · ₹300 follow-up within 10 days',
    doctors: ['dr-meera-rao', 'dr-arjun-shenoy'],
    sections: [
      {
        heading: 'What we see',
        bullets: [
          'Fever, cold, cough and throat pain',
          'Ear pain, sinusitis and chest infections',
          'Stomach upsets, acidity and diarrhoea',
          'Headaches, body pain and tiredness',
          'Blood pressure, thyroid and cholesterol reviews',
          'Minor cuts, burns, dressings, injections and nebulisation',
        ],
      },
      {
        heading: 'What happens at your visit',
        body: 'The doctor asks about your symptoms and past reports, examines you, and explains what they think is going on. If you need a blood test or scan, you get a clear request with the reason written down. Reports are reviewed with you in person or on a call.',
        bullets: [
          'Bring a list of the medicines you take, with doses.',
          'Bring previous prescriptions and reports if you have them.',
          'Most prescriptions are written for the shortest useful course.',
        ],
      },
      {
        heading: 'Who you will see',
        body: 'Dr. Meera Rao and Dr. Arjun Shenoy both see general medicine patients. Dr. Rao’s clinics are mostly in the mornings, with evening slots on Tuesday and Thursday. Dr. Shenoy sees patients every evening and on Sunday morning.',
      },
    ],
    emergency: {
      title: 'When not to wait for an appointment',
      text: 'Go to the nearest hospital emergency if you have chest pain, sudden breathlessness, weakness on one side of the body, slurred speech, uncontrolled bleeding, a seizure, or a fever with confusion.',
    },
    faqs: [
      {
        question: 'Do I need an appointment for a fever?',
        answer:
          'Appointments are preferred, but we keep a few slots in each session for walk-ins with fever or pain. Call ahead if you can, so the front desk can guide you.',
      },
      {
        question: 'Can I get an injection or dressing without a consultation?',
        answer:
          'If you have a prescription from one of our doctors, yes. Otherwise, a short consultation is needed so the doctor can check what is being treated.',
      },
      {
        question: 'Will I be admitted at the clinic?',
        answer:
          'No. We are an outpatient clinic and do not have inpatient beds. If you need hospital care, we explain why and help you arrange a referral.',
      },
    ],
  },
  {
    slug: 'pediatrics',
    name: 'Pediatrics & Child Care',
    selectLabel: 'Paediatrics & child care',
    icon: 'baby',
    shortDescription:
      'Newborn checks, childhood fevers, growth, nutrition, allergies and vaccinations.',
    pageTitle: 'Paediatrician in Jayanagar, Bengaluru',
    metaDescription:
      'Consultant paediatrician in Jayanagar 3rd Block, Bengaluru for newborn checks, childhood fevers, growth, allergies and vaccinations. Book with Dr. Nandini Iyer at Vatsalya Family Clinic.',
    intro:
      'We look after children from their first week through their teenage years. Visits are unhurried, and parents leave with clear instructions on what to watch for at home.',
    feeNote: '₹600 new consultation · ₹300 follow-up within 10 days',
    doctors: ['dr-nandini-iyer'],
    sections: [
      {
        heading: 'What we see',
        bullets: [
          'Newborn weight, feeding and jaundice checks',
          'Fever, cough, cold, ear and throat infections',
          'Diarrhoea, vomiting and stomach infections',
          'Growth, nutrition and iron-deficiency checks',
          'Asthma, eczema and food allergies',
          'Bedwetting, sleep and school-related concerns',
        ],
      },
      {
        heading: 'Vaccination visits',
        body: 'We follow the Indian Academy of Paediatrics (IAP) schedule as well as the government schedule. Bring your child’s immunisation card; we record the dose and tell you exactly what is due next. Children who have missed doses can catch up without starting over.',
        link: { label: 'See vaccination details', href: '/services/vaccination/' },
      },
      {
        heading: 'A note for parents',
        body: 'Common childhood illnesses are usually viral and settle with rest, fluids and simple fever medicine. We will tell you which symptoms mean “come back tomorrow” and which mean “go to hospital now”.',
      },
    ],
    emergency: {
      title: 'Bring your child to a hospital emergency if',
      text: 'Your baby is under 3 months and has a fever; your child is struggling to breathe, has a seizure, is unusually sleepy or difficult to wake, cannot keep fluids down, or has a serious injury or suspected poisoning. Call 108 if you need help getting there.',
    },
    faqs: [
      {
        question: 'My child has a fever. Should I give medicine before the visit?',
        answer:
          'You can give paracetamol in the dose that suits your child’s weight if they are uncomfortable. Note the time and dose, and bring the strip with you. Avoid other cold or fever medicines unless a doctor has prescribed them.',
      },
      {
        question: 'Do you see children on Sundays?',
        answer:
          'The Sunday morning clinic is run by a general physician and is suitable for common illnesses. For newborns and complex problems, we prefer that you see Dr. Nandini Iyer on a weekday.',
      },
      {
        question: 'My baby’s vaccines were delayed. Do we start again?',
        answer:
          'No. Most vaccines can be continued from where you left off. Bring the immunisation card or hospital discharge summary and we will make a catch-up plan.',
      },
    ],
  },
  {
    slug: 'womens-health',
    name: 'Women’s Health',
    selectLabel: 'Women’s health',
    icon: 'female',
    shortDescription:
      'Periods, PCOS, contraception, pregnancy care, infections and menopause.',
    pageTitle: 'Gynaecologist in Jayanagar, Bengaluru',
    metaDescription:
      'Gynaecologist in Jayanagar 3rd Block, Bengaluru for irregular periods, PCOS, contraception, antenatal care, infections and menopause. Book with Dr. Kavitha Prasad at Vatsalya Family Clinic.',
    intro:
      'Gynaecology visits should not feel rushed or awkward. Dr. Kavitha Prasad listens first, examines only when needed, and explains each option — including the option to wait.',
    feeNote: '₹600 new consultation · ₹300 follow-up within 10 days',
    doctors: ['dr-kavitha-prasad'],
    sections: [
      {
        heading: 'What we see',
        bullets: [
          'Irregular, painful or heavy periods',
          'PCOS and related concerns',
          'Vaginal discharge, itching and urinary tract infections',
          'Contraception counselling, including emergency contraception',
          'Pre-pregnancy advice and folic acid',
          'Routine antenatal care for low-risk pregnancies',
          'Postnatal checks, breastfeeding support and contraception after delivery',
          'Menopausal symptoms and bone health',
        ],
      },
      {
        heading: 'What we refer elsewhere',
        body: 'We refer early to a hospital with the right facilities for high-risk pregnancy, surgery for fibroids or ovarian cysts, fertility treatment, and any condition needing inpatient care. If you already have a gynaecologist, we are happy to work alongside them.',
      },
      {
        heading: 'What to bring',
        body: 'Bring the date of your last period, previous scans and reports, and a list of medicines you take. A nurse is present during gynaecological examinations.',
      },
    ],
    emergency: {
      title: 'When not to wait',
      text: 'Go to a hospital immediately for heavy bleeding with dizziness, severe lower abdominal pain, fainting, or reduced baby movements after 20 weeks. If you are pregnant and have bleeding, severe headache or blurred vision, do not wait for a clinic appointment.',
    },
    faqs: [
      {
        question: 'Do you do Pap smears?',
        answer:
          'Yes. A Pap test can be done during a routine visit, usually every three years for women aged 21–65. It is best done when you are not bleeding.',
      },
      {
        question: 'I am pregnant. Can I book directly with Dr. Kavitha?',
        answer:
          'Yes. Choose Women’s Health and one of her clinic sessions. Bring your previous scans, blood reports and a list of medicines. Your first visit includes a detailed history, blood pressure and weight check.',
      },
      {
        question: 'Do you prescribe emergency contraception?',
        answer:
          'Yes, after a short consultation. It works best when taken as early as possible and is not meant to be a regular method of contraception.',
      },
    ],
  },
  {
    slug: 'diabetes-hypertension',
    name: 'Diabetes & Blood Pressure Care',
    selectLabel: 'Diabetes & blood pressure care',
    icon: 'heart-pulse',
    shortDescription:
      'Diagnosis, medicines, insulin, diet guidance and routine monitoring for diabetes and high blood pressure.',
    pageTitle: 'Diabetes & Blood Pressure Care in Jayanagar',
    metaDescription:
      'Diabetes and high blood pressure care in Jayanagar 3rd Block, Bengaluru. Diagnosis, medicine review, insulin initiation, diet guidance and regular monitoring with Dr. Meera Rao at Vatsalya Family Clinic.',
    intro:
      'Long-term conditions need steady follow-up, not a new plan every few months. Dr. Meera Rao reviews your numbers, your medicines and how you feel, then agrees on a plan you can keep up at home.',
    feeNote: '₹600 new consultation · ₹300 follow-up within 10 days',
    doctors: ['dr-meera-rao', 'dr-arjun-shenoy'],
    sections: [
      {
        heading: 'What we do',
        bullets: [
          'Confirm a new diagnosis of diabetes or high blood pressure',
          'Review HbA1c, fasting and post-meal sugar, lipid, kidney and urine reports',
          'Start or adjust tablets and insulin',
          'Check your home glucose meter and BP monitor technique',
          'Annual foot check and eye-test reminders',
          'Diet and activity advice that fits Indian meals',
          'Coordinate with your cardiologist or nephrologist when needed',
        ],
      },
      {
        heading: 'What to bring',
        body: 'Bring your glucose meter or logbook, recent blood and urine reports, and all medicine strips — including supplements and ayurvedic or homoeopathic remedies, which can affect sugar and blood pressure.',
      },
      {
        heading: 'How often will I need a review?',
        body: 'If your medicines have just changed, we usually review you in two to four weeks. Once your numbers are stable, a three-monthly visit with an HbA1c is often enough. Your review dates are written on the prescription.',
      },
    ],
    emergency: {
      title: 'Red flags',
      text: 'Very high sugar with vomiting, deep breathing or drowsiness; low sugar with confusion or a seizure; chest pain, breathlessness or sudden weakness — these need a hospital emergency, not a clinic appointment.',
    },
    faqs: [
      {
        question: 'Can you start insulin at the clinic?',
        answer:
          'Yes. We start insulin for type 2 diabetes when tablets alone are not enough, teach you how to store and inject it, and review the dose within a week.',
      },
      {
        question: 'How often should I check my sugar at home?',
        answer:
          'If your medicines have just changed, we may ask for three or four checks a week. Once your numbers are stable, an HbA1c every three months is usually enough. We write the plan down for you.',
      },
      {
        question: 'Do I need to fast for my visit?',
        answer:
          'Not unless we ask you to. If you are due for fasting blood tests, the lab will tell you when to stop eating.',
      },
    ],
  },
  {
    slug: 'vaccination',
    name: 'Vaccination',
    selectLabel: 'Vaccination',
    icon: 'syringe',
    shortDescription:
      'Childhood immunisations, adult boosters, flu, HPV and travel vaccines, given by trained nurses.',
    pageTitle: 'Vaccination Clinic in Jayanagar, Bengaluru',
    metaDescription:
      'Childhood and adult vaccination in Jayanagar 3rd Block, Bengaluru. IAP schedule immunisations, tetanus boosters, flu, hepatitis B, pneumococcal and HPV vaccines at Vatsalya Family Clinic.',
    intro:
      'Vaccines work best when they are given on time and recorded properly. Our nurses are experienced with children and adults, and every dose is entered on your card and in our register.',
    feeNote: 'Vaccine cost varies by brand · call the front desk for today’s price',
    doctors: ['dr-nandini-iyer', 'dr-meera-rao', 'dr-arjun-shenoy'],
    sections: [
      {
        heading: 'Vaccines we give',
        bullets: [
          'Childhood vaccines on the IAP and government schedules: BCG, hepatitis B, OPV/IPV, DPT, Hib, rotavirus, pneumococcal, MMR, varicella, hepatitis A and typhoid',
          'Tetanus and Td/Tdap boosters',
          'Annual flu vaccine',
          'Pneumococcal vaccine for adults over 50 and people with diabetes, asthma or heart disease',
          'Hepatitis B for adults',
          'HPV vaccine for girls and boys, ideally between 9 and 14 years',
          'Travel vaccines such as hepatitis A, typhoid and rabies, with a week’s notice',
        ],
      },
      {
        heading: 'Before you come',
        body: 'Eat normally. Bring your immunisation card or previous records, and tell the nurse about allergies, pregnancy, a recent illness, or any condition or medicine that affects your immune system. A mild cold without fever is usually not a reason to delay.',
      },
      {
        heading: 'After the vaccine',
        body: 'A sore arm, mild fever or fussiness for a day or two is common. Give paracetamol as advised and keep the site clean. Come back or go to a hospital if there is difficulty breathing, swelling of the face or lips, a seizure, or a fever that does not settle.',
      },
    ],
    faqs: [
      {
        question: 'How much do vaccines cost?',
        answer:
          'The price depends on the brand and whether it is a combination vaccine. The front desk will tell you the exact cost and confirm availability before giving the dose.',
      },
      {
        question: 'Can adults get vaccinated here?',
        answer:
          'Yes. We give tetanus boosters, flu, hepatitis B, pneumococcal and HPV vaccines to adults. A doctor reviews your history first.',
      },
      {
        question: 'Do you provide a vaccination certificate?',
        answer:
          'Yes. Every dose is entered on your immunisation card, and we can issue a certificate for school, travel or visa requirements if you tell us in advance.',
      },
    ],
  },
  {
    slug: 'preventive-health',
    name: 'Preventive Health Checkups',
    selectLabel: 'Preventive health checkup',
    icon: 'clipboard-check',
    shortDescription:
      'Basic screening for sugar, blood pressure, cholesterol, thyroid, anaemia and vitamin levels.',
    pageTitle: 'Health Checkup Packages in Jayanagar, Bengaluru',
    metaDescription:
      'Preventive health checkups in Jayanagar 3rd Block, Bengaluru. Physician consultation, BP, sugar, cholesterol, thyroid, CBC and ECG screening with a clear post-report review at Vatsalya Family Clinic.',
    intro:
      'A checkup is useful when it answers a specific question. We start with your age, family history and lifestyle, then suggest only the tests that would change what we do next.',
    feeNote: 'Basic checkups start at ₹1,800 · itemised estimate before any test',
    doctors: ['dr-meera-rao', 'dr-arjun-shenoy'],
    sections: [
      {
        heading: 'Who it is for',
        bullets: [
          'Adults who feel well but want a baseline check',
          'People with a family history of diabetes, heart disease or thyroid disease',
          'Anyone whose doctor has asked for annual screening',
          'Adults over 40 who have not had blood pressure, sugar or cholesterol checked in the last year',
        ],
      },
      {
        heading: 'What a checkup includes',
        body: 'A physician consultation, blood pressure, weight and BMI, and a set of basic tests chosen for you. Common tests are fasting blood sugar, lipid profile, complete blood count, thyroid (TSH), liver and kidney function, and urine routine. Vitamin D, vitamin B12 or an ECG are added when they are likely to be useful.',
        bullets: [
          'Basic packages start at ₹1,800.',
          'You get an itemised estimate before any test.',
          'Reports usually come back within 24–48 hours.',
        ],
      },
      {
        heading: 'What happens after the tests',
        body: 'You have a review visit, in person or online, to go through the reports. If everything is normal, we tell you when to repeat the tests. If something needs attention, we explain the next step and start treatment or refer you.',
      },
    ],
    faqs: [
      {
        question: 'Should I fast for a health checkup?',
        answer:
          'Most packages need 8–10 hours of fasting for blood sugar and lipids. Water is fine. If you have diabetes or take morning medicines, tell us when booking so we can plan around them.',
      },
      {
        question: 'Can I have a checkup during my periods?',
        answer:
          'Yes. It may affect urine tests slightly but does not make the checkup invalid. Tell the nurse if you are pregnant or could be pregnant.',
      },
      {
        question: 'Can I choose only a few tests?',
        answer:
          'Yes. The doctor will help you pick tests based on your history. There is no need to buy a full package if you do not need it.',
      },
    ],
  },
];

export const serviceBySlug = (slug: string): Service | undefined =>
  services.find((service) => service.slug === slug);

export const serviceName = (slug: string): string => {
  if (slug === 'online-consultation') return 'Online consultation';
  if (slug === 'not-sure') return 'Not sure — help me choose';
  return serviceBySlug(slug)?.name ?? slug;
};
