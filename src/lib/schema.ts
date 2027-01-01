import { clinic } from '../data/clinic';
import type { Doctor } from '../data/doctors';
import type { Faq } from '../data/faqs';
import type { Service } from '../data/services';

export const FALLBACK_SITE = 'https://www.vatsalyaclinic.in';

type SiteInput = URL | string;
type JsonLd = Record<string, unknown>;

const base = (site: SiteInput): URL => new URL(site.toString());

export const absoluteUrl = (path: string, site: SiteInput = FALLBACK_SITE): string =>
  new URL(path, base(site)).href;

export const clinicRef = (site: SiteInput): { '@id': string } => ({
  '@id': absoluteUrl('/#clinic', site),
});

export const websiteRef = (site: SiteInput): { '@id': string } => ({
  '@id': absoluteUrl('/#website', site),
});

const postalAddress = () => ({
  '@type': 'PostalAddress',
  streetAddress: `${clinic.address.line1}, ${clinic.address.line2}`,
  addressLocality: clinic.address.locality,
  addressRegion: clinic.address.region,
  postalCode: clinic.address.postalCode,
  addressCountry: clinic.address.countryCode,
});

export const clinicSchema = (site: SiteInput = FALLBACK_SITE): JsonLd => ({
  '@type': 'MedicalClinic',
  '@id': absoluteUrl('/#clinic', site),
  name: clinic.name,
  alternateName: 'Vatsalya Clinic',
  url: absoluteUrl('/', site),
  logo: absoluteUrl('/icons/icon-512.png', site),
  image: absoluteUrl('/og/vatsalya-clinic-jayanagar.jpg', site),
  description: clinic.description,
  telephone: clinic.phoneRaw,
  email: clinic.email,
  foundingDate: String(clinic.foundedYear),
  priceRange: '₹₹',
  currenciesAccepted: 'INR',
  paymentAccepted: 'Cash, UPI, Credit Card, Debit Card',
  address: postalAddress(),
  geo: {
    '@type': 'GeoCoordinates',
    latitude: clinic.address.geo.latitude,
    longitude: clinic.address.geo.longitude,
  },
  hasMap: clinic.maps.listingUrl,
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '08:00',
      closes: '13:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '16:30',
      closes: '20:30',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Sunday',
      opens: '09:00',
      closes: '12:30',
    },
  ],
  medicalSpecialty: ['PrimaryCare', 'Pediatric', 'Gynecologic'],
  knowsLanguage: [...clinic.languages],
  areaServed: [
    { '@type': 'City', name: 'Bengaluru' },
    { '@type': 'Place', name: 'Jayanagar' },
  ],
  availableLanguage: [...clinic.languages],
});

export const websiteSchema = (site: SiteInput = FALLBACK_SITE): JsonLd => ({
  '@type': 'WebSite',
  '@id': absoluteUrl('/#website', site),
  url: absoluteUrl('/', site),
  name: clinic.name,
  publisher: clinicRef(site),
  inLanguage: 'en-IN',
});

export const webPageSchema = ({
  site,
  path,
  name,
  description,
  type = 'WebPage',
}: {
  site: SiteInput;
  path: string;
  name: string;
  description: string;
  type?: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage' | 'MedicalWebPage';
}): JsonLd => {
  const url = absoluteUrl(path, site);
  return {
    '@type': type,
    '@id': `${url}#webpage`,
    url,
    name,
    description,
    isPartOf: websiteRef(site),
    inLanguage: 'en-IN',
    about: clinicRef(site),
  };
};

const DOCTOR_SPECIALTIES: Record<string, string[]> = {
  'dr-meera-rao': ['PrimaryCare', 'Endocrine'],
  'dr-arjun-shenoy': ['PrimaryCare'],
  'dr-nandini-iyer': ['Pediatric'],
  'dr-kavitha-prasad': ['Gynecologic', 'Obstetric'],
};

export const physicianSchema = ({
  doctor,
  site,
  path,
  image,
}: {
  doctor: Doctor;
  site: SiteInput;
  path: string;
  image?: string;
}): JsonLd => {
  const url = absoluteUrl(path, site);
  return {
    '@type': 'Physician',
    '@id': `${url}#physician`,
    name: doctor.name,
    url,
    ...(image ? { image: absoluteUrl(image, site) } : {}),
    description: doctor.shortBio,
    medicalSpecialty: DOCTOR_SPECIALTIES[doctor.slug] ?? ['PrimaryCare'],
    knowsLanguage: [...doctor.languages],
    telephone: clinic.phoneRaw,
    worksFor: clinicRef(site),
    address: postalAddress(),
  };
};

export const serviceSchema = ({
  service,
  site,
  path,
}: {
  service: Service;
  site: SiteInput;
  path: string;
}): JsonLd => {
  const url = absoluteUrl(path, site);
  return {
    '@type': 'Service',
    '@id': `${url}#service`,
    name: service.name,
    serviceType: service.name,
    description: service.shortDescription,
    url,
    provider: clinicRef(site),
    areaServed: [
      { '@type': 'Place', name: 'Jayanagar, Bengaluru' },
      { '@type': 'City', name: 'Bengaluru' },
    ],
  };
};

export const faqSchema = (faqs: Faq[]): JsonLd => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
});

export type Crumb = {
  name: string;
  path: string;
};

export const breadcrumbSchema = (items: Crumb[], site: SiteInput = FALLBACK_SITE): JsonLd => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: absoluteUrl(item.path, site),
  })),
});

export const reserveActionSchema = (site: SiteInput = FALLBACK_SITE): JsonLd => ({
  '@type': 'ReserveAction',
  name: 'Book an appointment',
  target: {
    '@type': 'EntryPoint',
    urlTemplate: absoluteUrl('/book/', site),
    actionPlatform: [
      'https://schema.org/DesktopWebPlatform',
      'https://schema.org/MobileWebPlatform',
    ],
  },
});
