export type Faq = {
  question: string;
  answer: string;
};

export const homeFaqs: Faq[] = [
  {
    question: 'Do you accept walk-ins?',
    answer:
      'Yes, when there is a free slot. Evenings and Sunday mornings fill up first, so call ahead or book online if you can. Patients with an appointment are seen first.',
  },
  {
    question: 'How do I book an appointment?',
    answer:
      'Use the appointment form on this site, call +91 98450 12345, or WhatsApp us. The form is a request: the front desk will call you back to confirm the doctor and time.',
  },
  {
    question: 'What are the consultation fees?',
    answer:
      'A new in-clinic consultation is ₹600 and a follow-up within 10 days is ₹300. Online consultations are ₹400. Tests, vaccines and procedures are charged separately, and you will be told the cost before anything is done.',
  },
  {
    question: 'Can I consult online?',
    answer:
      'Yes, for follow-ups, report reviews and minor illnesses. Online slots are available on weekdays by appointment. We do not do online consultations for emergencies, first-time visits for babies under 3 months, or problems that need a physical examination.',
  },
  {
    question: 'Which doctor should I see?',
    answer:
      'For fever, blood pressure, sugar or general health, choose a general physician. For children under 16, choose the paediatrician. For period, pregnancy or menopause concerns, choose the gynaecologist. If you are unsure, select “Any available doctor” and the front desk will guide you.',
  },
  {
    question: 'What should I bring to my visit?',
    answer:
      'A photo ID, previous prescriptions and reports, and a list of medicines you take. For children, bring the immunisation card. For a gynaecology visit, bring the date of your last period.',
  },
  {
    question: 'Is the clinic open on Sundays?',
    answer:
      'Yes, from 9:00 am to 12:30 pm, for general medicine with Dr. Arjun Shenoy. The other specialists do not hold clinic on Sundays.',
  },
  {
    question: 'Do you treat emergencies?',
    answer:
      'No. We are an outpatient clinic without an emergency department or inpatient beds. For chest pain, breathlessness, accidents, seizures or heavy bleeding, call 108 or go to the nearest hospital.',
  },
];
