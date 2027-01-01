export const clinic = {
  name: 'Vatsalya Family Clinic',
  shortName: 'Vatsalya',
  tagline: 'Family medicine in Jayanagar 3rd Block, Bengaluru',
  description:
    'Vatsalya Family Clinic is a family medicine clinic in Jayanagar 3rd Block, Bengaluru, offering general medicine, paediatrics, women’s health, diabetes and blood pressure care, vaccination and preventive health checkups.',
  foundedYear: 2012,
  siteUrl: 'https://www.vatsalyaclinic.in',

  phoneDisplay: '+91 98450 12345',
  phoneRaw: '+919845012345',
  phoneHref: 'tel:+919845012345',

  whatsappDisplay: '+91 98450 12345',
  whatsappNumber: '919845012345',
  whatsappMessage: 'Hello, I would like to book an appointment at Vatsalya Family Clinic.',

  email: 'frontdesk@vatsalyaclinic.in',
  emailHref: 'mailto:frontdesk@vatsalyaclinic.in',

  address: {
    line1: 'No. 28, 9th Main Road',
    line2: '3rd Block, Jayanagar',
    locality: 'Bengaluru',
    region: 'Karnataka',
    postalCode: '560011',
    country: 'India',
    countryCode: 'IN',
    full: 'No. 28, 9th Main Road, 3rd Block, Jayanagar, Bengaluru, Karnataka 560011',
    landmark: 'Near 3rd Block Park, a short walk from Jayanagar Metro Station',
    geo: {
      latitude: 12.9302,
      longitude: 77.5836,
    },
  },

  hours: [
    {
      days: 'Monday – Saturday',
      sessions: ['8:00 am – 1:00 pm', '4:30 pm – 8:30 pm'],
    },
    {
      days: 'Sunday',
      sessions: ['9:00 am – 12:30 pm'],
    },
  ],
  hoursShort: 'Mon–Sat 8:00 am–1:00 pm & 4:30–8:30 pm · Sun 9:00 am–12:30 pm',
  sundayNote: 'Sunday morning clinic is run by Dr. Arjun Shenoy (general medicine).',

  fees: {
    newConsultation: 600,
    followUp: 300,
    followUpDays: 10,
    online: 400,
  },

  maps: {
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Vatsalya+Family+Clinic%2C+9th+Main+Road%2C+Jayanagar+3rd+Block%2C+Bengaluru',
    listingUrl:
      'https://www.google.com/maps/search/?api=1&query=Vatsalya+Family+Clinic+Jayanagar+Bengaluru',
    embedUrl:
      'https://www.google.com/maps?q=Vatsalya+Family+Clinic%2C+9th+Main+Road%2C+Jayanagar+3rd+Block%2C+Bengaluru&output=embed',
  },

  reviewsUrl:
    'https://www.google.com/maps/search/?api=1&query=Vatsalya+Family+Clinic+Jayanagar+Bengaluru',

  emergency: {
    title: 'This is not an emergency service',
    text: 'For chest pain, breathlessness, stroke symptoms, seizures, severe injuries or heavy bleeding, call 108 or go to the nearest hospital emergency department.',
  },

  languages: ['English', 'Kannada', 'Hindi'],
} as const;

export const whatsappLink = (message: string = clinic.whatsappMessage): string =>
  `https://wa.me/${clinic.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const fullAddress = clinic.address.full;

export const directionsLabel = 'Get directions';
