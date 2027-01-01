import { doctors, doctorBySlug, type Doctor } from '../data/doctors';
import { services, serviceBySlug, serviceName } from '../data/services';

export const ANY_DOCTOR = 'any';
export const SERVICE_NOT_SURE = 'not-sure';
export const SERVICE_ONLINE = 'online-consultation';

export const BOOKING_TIMES = ['morning', 'evening', 'sunday-morning', 'anytime'] as const;
export type PreferredTime = (typeof BOOKING_TIMES)[number];

export const TIME_LABELS: Record<PreferredTime, string> = {
  morning: 'Morning (8:00 am – 1:00 pm)',
  evening: 'Evening (4:30 pm – 8:30 pm)',
  'sunday-morning': 'Sunday morning (9:00 am – 12:30 pm)',
  anytime: 'Any available time',
};

export const bookingServiceOptions = [
  ...services.map((service) => ({ value: service.slug, label: service.selectLabel })),
  { value: SERVICE_ONLINE, label: 'Online consultation (video or phone)' },
  { value: SERVICE_NOT_SURE, label: 'Not sure — help me choose' },
];

export const bookingDoctorOptions = [
  { value: ANY_DOCTOR, label: 'Any available doctor' },
  ...doctors.map((doctor) => ({ value: doctor.slug, label: doctor.name })),
];

const SERVICE_VALUES = new Set(bookingServiceOptions.map((option) => option.value));
const DOCTOR_VALUES = new Set(bookingDoctorOptions.map((option) => option.value));
const TIME_VALUES = new Set<string>(BOOKING_TIMES);

const WEEKDAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const NAME_PATTERN = /^[\p{L}\p{M}][\p{L}\p{M} .'’-]*$/u;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const MAX_BOOKING_DAYS_AHEAD = 60;

export type BookingField =
  | 'name'
  | 'phone'
  | 'email'
  | 'doctor'
  | 'service'
  | 'preferredDate'
  | 'preferredTime'
  | 'message'
  | 'form';

export type BookingErrors = Partial<Record<BookingField, string>>;

export type BookingInput = {
  name?: unknown;
  phone?: unknown;
  email?: unknown;
  doctor?: unknown;
  service?: unknown;
  preferredDate?: unknown;
  preferredTime?: unknown;
  message?: unknown;
  website?: unknown;
  startedAt?: unknown;
};

export type BookingData = {
  name: string;
  phone: string;
  email: string;
  doctor: string;
  service: string;
  preferredDate: string;
  preferredTime: PreferredTime;
  message: string;
};

export type BookingValidation =
  | { ok: true; data: BookingData }
  | { ok: false; errors: BookingErrors };

const asString = (value: unknown): string => (typeof value === 'string' ? value : value == null ? '' : String(value));

const cleanText = (value: unknown, max: number): string =>
  asString(value)
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/[ \t]+/g, ' ')
    .trim()
    .slice(0, max + 1);

export const istTodayIso = (now: Date = new Date()): string => {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now);
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? '';
  return `${get('year')}-${get('month')}-${get('day')}`;
};

export const parseIsoDate = (value: string): Date | null => {
  if (!DATE_PATTERN.test(value)) return null;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return null;
  }
  return date;
};

const addDays = (iso: string, days: number): string => {
  const date = parseIsoDate(iso);
  if (!date) return iso;
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
};

export const maxBookingDateIso = (now: Date = new Date()): string =>
  addDays(istTodayIso(now), MAX_BOOKING_DAYS_AHEAD);

export const dayOfWeek = (iso: string): number => {
  const date = parseIsoDate(iso);
  return date ? date.getUTCDay() : -1;
};

export const formatBookingDate = (iso: string): string => {
  const date = parseIsoDate(iso);
  if (!date) return iso;
  return new Intl.DateTimeFormat('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
};

export const normalizePhone = (value: unknown): string | null => {
  let digits = asString(value).replace(/\D/g, '');
  if (digits.startsWith('0091')) digits = digits.slice(4);
  else if (digits.startsWith('91') && digits.length === 12) digits = digits.slice(2);
  else if (digits.startsWith('0') && digits.length === 11) digits = digits.slice(1);
  return /^[6-9]\d{9}$/.test(digits) ? `+91${digits}` : null;
};

export const displayPhone = (e164: string): string => {
  const digits = e164.replace(/\D/g, '');
  const local = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
  return local.length === 10 ? `${local.slice(0, 5)} ${local.slice(5)}` : e164;
};

export const doctorsForService = (service: string): string[] => {
  if (!service || service === SERVICE_NOT_SURE) return doctors.map((doctor) => doctor.slug);
  return doctors
    .filter((doctor) => doctor.services.includes(service))
    .map((doctor) => doctor.slug);
};

export const timesForChoice = (params: {
  doctor: string;
  service: string;
  preferredDate: string;
}): PreferredTime[] => {
  const { doctor, service, preferredDate } = params;
  if (!service || !preferredDate || !parseIsoDate(preferredDate)) return [...BOOKING_TIMES];
  if (service === SERVICE_NOT_SURE) return [...BOOKING_TIMES];

  const day = dayOfWeek(preferredDate);
  if (day < 0) return [];

  const isSunday = day === 0;
  const isOnline = service === SERVICE_ONLINE;

  const chosen: Doctor[] =
    doctor === ANY_DOCTOR
      ? doctors
      : [doctorBySlug(doctor)].filter((item): item is Doctor => Boolean(item));
  const eligible = chosen.filter((doc) => doc.services.includes(service));
  if (!eligible.length) return [];

  if (isOnline) {
    if (isSunday) return [];
    const onlineDoctors = eligible.filter((doc) => doc.schedule.online.includes(day));
    return onlineDoctors.length ? ['evening', 'anytime'] : [];
  }

  if (isSunday) {
    const sundayDoctors = eligible.filter((doc) => doc.schedule.sundayMorning);
    return sundayDoctors.length ? ['sunday-morning', 'anytime'] : [];
  }

  const times: PreferredTime[] = [];
  if (eligible.some((doc) => doc.schedule.morning.includes(day))) times.push('morning');
  if (eligible.some((doc) => doc.schedule.evening.includes(day))) times.push('evening');
  if (times.length) times.push('anytime');
  return times;
};

export const validateBooking = (input: BookingInput, now: Date = new Date()): BookingValidation => {
  const errors: BookingErrors = {};

  const name = cleanText(input.name, 80);
  if (name.length < 2) errors.name = 'Enter your full name.';
  else if (name.length > 80) errors.name = 'Keep your name within 80 characters.';
  else if (!NAME_PATTERN.test(name)) errors.name = 'Use letters, spaces, dots, hyphens or apostrophes only.';

  const phone = normalizePhone(input.phone);
  if (!phone) errors.phone = 'Enter a 10-digit Indian mobile number, for example 98450 12345.';

  const emailRaw = cleanText(input.email, 120).toLowerCase();
  let email = '';
  if (emailRaw) {
    if (emailRaw.length > 120 || !EMAIL_PATTERN.test(emailRaw)) {
      errors.email = 'Enter a valid email address, or leave this field blank.';
    } else {
      email = emailRaw;
    }
  }

  const doctor = asString(input.doctor).trim() || ANY_DOCTOR;
  if (!DOCTOR_VALUES.has(doctor)) errors.doctor = 'Choose a doctor from the list.';

  const service = asString(input.service).trim();
  if (!service) errors.service = 'Choose the type of visit you need.';
  else if (!SERVICE_VALUES.has(service)) errors.service = 'Choose a service from the list.';

  const preferredDate = asString(input.preferredDate).trim();
  const today = istTodayIso(now);
  const maxDate = maxBookingDateIso(now);
  const parsedDate = preferredDate ? parseIsoDate(preferredDate) : null;
  if (!preferredDate) errors.preferredDate = 'Choose a preferred date.';
  else if (!parsedDate) errors.preferredDate = 'Enter the date as YYYY-MM-DD.';
  else if (preferredDate < today) errors.preferredDate = 'Choose today or a later date.';
  else if (preferredDate > maxDate) errors.preferredDate = 'You can request a date within the next 60 days.';

  const preferredTime = asString(input.preferredTime).trim() as PreferredTime;
  if (!preferredTime) errors.preferredTime = 'Choose a preferred time.';
  else if (!TIME_VALUES.has(preferredTime)) errors.preferredTime = 'Choose a time from the list.';

  const message = cleanText(input.message, 500);
  if (message.length > 500) errors.message = 'Keep your message within 500 characters.';

  if (
    !errors.service &&
    !errors.doctor &&
    service !== SERVICE_NOT_SURE &&
    doctor !== ANY_DOCTOR
  ) {
    const doc = doctorBySlug(doctor);
    if (doc && !doc.services.includes(service)) {
      errors.doctor = `${doc.name} does not see patients for ${serviceName(service)}. Choose another doctor or “Any available doctor”.`;
    }
  }

  if (!errors.doctor && !errors.service && !errors.preferredDate && !errors.preferredTime) {
    const day = dayOfWeek(preferredDate);
    const isSunday = day === 0;
    const weekday = WEEKDAY_NAMES[day] ?? '';
    const isOnline = service === SERVICE_ONLINE;

    if (service !== SERVICE_NOT_SURE) {
      const allowedTimes = timesForChoice({ doctor, service, preferredDate });

      if (isSunday) {
        if (isOnline) {
          errors.preferredTime = 'Online consultations are not available on Sundays. Choose a weekday.';
        } else if (doctor === ANY_DOCTOR && (service === 'pediatrics' || service === 'womens-health')) {
          errors.preferredDate = 'Our Sunday clinic is for general medicine only. Please choose a weekday for this service.';
        } else if (doctor !== ANY_DOCTOR) {
          const doc = doctorBySlug(doctor);
          if (doc && !doc.schedule.sundayMorning) {
            errors.doctor = `${doc.name} does not hold clinic on Sundays. Choose another date or “Any available doctor”.`;
          } else if (preferredTime !== 'sunday-morning' && preferredTime !== 'anytime') {
            errors.preferredTime =
              'On Sundays we only have a morning clinic (9:00 am – 12:30 pm). Choose “Sunday morning” or “Any available time”.';
          }
        } else if (preferredTime !== 'sunday-morning' && preferredTime !== 'anytime') {
          errors.preferredTime =
            'On Sundays we only have a morning clinic (9:00 am – 12:30 pm). Choose “Sunday morning” or “Any available time”.';
        }
      } else if (preferredTime === 'sunday-morning') {
        errors.preferredTime = 'Sunday morning slots are only available on Sundays. Choose morning, evening or any time.';
      } else if (isOnline && preferredTime === 'morning') {
        errors.preferredTime =
          'Online consultations are available in the evening only. Choose “Evening” or “Any available time”.';
      } else if (!allowedTimes.includes(preferredTime)) {
        if (doctor !== ANY_DOCTOR) {
          const doc = doctorBySlug(doctor);
          if (doc) {
            if (isOnline) {
              errors.doctor = `${doc.name} does not have online consultations on ${weekday}s. Choose another date or doctor.`;
            } else if (!doc.services.includes(service)) {
              errors.doctor = `${doc.name} does not see patients for ${serviceName(service)}. Choose another doctor or “Any available doctor”.`;
            } else if (preferredTime === 'morning') {
              errors.preferredTime = `${doc.name} does not have a morning clinic on ${weekday}s. Choose another time or date.`;
            } else if (preferredTime === 'evening') {
              errors.preferredTime = `${doc.name} does not have an evening clinic on ${weekday}s. Choose another time or date.`;
            } else {
              errors.preferredTime = `${doc.name} does not hold clinic on ${weekday}s. Choose another date.`;
            }
          }
        } else if (isOnline) {
          errors.preferredTime = `Online consultations are not available on ${weekday}s. Choose another weekday.`;
        } else {
          errors.preferredTime = `No doctor is available for ${serviceName(service)} on ${weekday}s at that time. Choose another date or time.`;
        }
      }
    }
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return {
    ok: true,
    data: {
      name,
      phone: phone as string,
      email,
      doctor,
      service,
      preferredDate,
      preferredTime,
      message,
    },
  };
};

export const doctorForBooking = (slug: string): Doctor | undefined =>
  slug === ANY_DOCTOR ? undefined : doctorBySlug(slug);

export const isKnownService = (slug: string): boolean => Boolean(serviceBySlug(slug));
