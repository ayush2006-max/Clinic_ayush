export type Review = {
  quote: string;
  name: string;
  area: string;
  context: string;
};

export const reviews: Review[] = [
  {
    quote:
      'I brought my mother in for her diabetes review. Dr. Meera went through her reports line by line and changed one tablet instead of adding three. Her sugar has been steadier since.',
    name: 'Rekha S.',
    area: 'Jayanagar 4th Block',
    context: 'Diabetes review · Dr. Meera Rao',
  },
  {
    quote:
      'My son had a high fever for two days. Dr. Nandini explained why it was likely viral, told us exactly what to watch for, and asked us to come back the next evening. We never felt rushed.',
    name: 'Karthik M.',
    area: 'JP Nagar',
    context: 'Child care · Dr. Nandini Iyer',
  },
  {
    quote:
      'I had been putting off a gynaecology visit for months. Dr. Kavitha was straightforward and kind, and a nurse was present for the examination. The clinic also felt calm and clean.',
    name: 'Shruthi G.',
    area: 'Jayanagar 3rd Block',
    context: 'Women’s health · Dr. Kavitha Prasad',
  },
  {
    quote:
      'Walked in at 8:30 one evening with a bad cough and wheezing. Dr. Arjun saw me within fifteen minutes and showed me how to use my inhaler properly. The nebulisation helped before I left.',
    name: 'Mohammed A.',
    area: 'Wilson Garden',
    context: 'General medicine · Dr. Arjun Shenoy',
  },
  {
    quote:
      'We came for my daughter’s six-week vaccines. The nurse showed us the vial and expiry date before opening it and wrote the next due date on the card. Small things, but they mattered to us.',
    name: 'Ananya R.',
    area: 'Jayanagar 2nd Block',
    context: 'Child vaccination · Nursing team',
  },
  {
    quote:
      'The online follow-up saved me a trip across town. The call started on time, Dr. Rao had already seen my reports from the earlier visit, and the prescription reached me by email the same evening.',
    name: 'Prakash N.',
    area: 'Whitefield',
    context: 'Online consultation · Dr. Meera Rao',
  },
];
