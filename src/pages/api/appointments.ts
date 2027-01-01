import type { APIContext, APIRoute } from 'astro';
import { validateBooking, type BookingErrors, type BookingInput } from '../../lib/booking-rules';
import { clinic } from '../../data/clinic';
import { createAppointment, newReference, type AppointmentRecord } from '../../lib/server/db';
import { fallbackPage } from '../../lib/server/fallback-html';
import { notifyNewAppointment, smtpConfigured } from '../../lib/server/notify';
import { checkRateLimit } from '../../lib/server/rate-limit';

export const prerender = false;

const FALLBACK_SITE = 'https://www.vatsalyaclinic.in';
const MAX_BODY_LENGTH = 20_000;
const MIN_FILL_MS = 800;
const MAX_FORM_AGE_MS = 6 * 60 * 60 * 1000;
const MAX_CLOCK_SKEW_MS = 2 * 60 * 1000;

const json = (body: Record<string, unknown>, status: number, headers: Record<string, string> = {}): Response =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...headers,
    },
  });

const siteOrigin = (): string => {
  try {
    return new URL(process.env.PUBLIC_SITE_URL || FALLBACK_SITE).origin;
  } catch {
    return FALLBACK_SITE;
  }
};

const allowedOrigin = (request: Request): boolean => {
  const origin = request.headers.get('origin');
  if (!origin || origin === 'null') return !origin;
  let requestOrigin = '';
  try {
    requestOrigin = new URL(request.url).origin;
  } catch {
    requestOrigin = '';
  }
  return origin === requestOrigin || origin === siteOrigin();
};

const trustedClientIp = (context: APIContext): string => {
  const trustProxy = /^(1|true|yes)$/i.test((process.env.TRUST_PROXY ?? '').trim());
  if (trustProxy) {
    const forwarded = context.request.headers.get('x-forwarded-for');
    const first = forwarded?.split(',')[0]?.trim();
    if (first) return first;
  }
  try {
    return context.clientAddress || 'unknown';
  } catch {
    return 'unknown';
  }
};

const errorsToLines = (errors: BookingErrors): string[] =>
  Object.values(errors).filter((message): message is string => Boolean(message));

const formErrorResponse = (isJson: boolean, errors: BookingErrors, status = 422): Response => {
  if (isJson) return json({ ok: false, errors }, status);
  return fallbackPage({
    title: 'Check your appointment request',
    eyebrow: 'Appointment request',
    heading: 'Please check a few details.',
    message: 'Nothing has been sent yet. Go back to the form, correct the details below and send it again.',
    errors: errorsToLines(errors),
    status,
  });
};

const genericErrorResponse = (isJson: boolean, status: number, message: string, title: string): Response => {
  if (isJson) return json({ ok: false, message }, status);
  return fallbackPage({
    title,
    eyebrow: 'Appointment request',
    heading: title,
    message,
    status,
  });
};

const honeypotSuccess = (isJson: boolean): Response => {
  if (isJson) return json({ ok: true, reference: newReference() }, 201);
  return new Response(null, {
    status: 303,
    headers: { Location: '/appointment-received/', 'Cache-Control': 'no-store' },
  });
};

const successResponse = (isJson: boolean, reference: string): Response => {
  if (isJson) return json({ ok: true, reference }, 201);
  return new Response(null, {
    status: 303,
    headers: { Location: '/appointment-received/', 'Cache-Control': 'no-store' },
  });
};

export const ALL: APIRoute = async (context) => {
  const { request } = context;

  if (request.method !== 'POST') {
    return json({ ok: false, message: 'Method not allowed. Use POST.' }, 405, { Allow: 'POST' });
  }

  if (!allowedOrigin(request)) {
    return json({ ok: false, message: 'Request origin not allowed.' }, 403);
  }

  const contentType = (request.headers.get('content-type') ?? '').split(';')[0].trim().toLowerCase();
  const isJson = contentType === 'application/json';
  const isForm = contentType === 'application/x-www-form-urlencoded';

  if (!isJson && !isForm) {
    return json({ ok: false, message: 'Send the form as JSON or URL-encoded form data.' }, 415);
  }

  const declaredLength = Number.parseInt(request.headers.get('content-length') ?? '', 10);
  if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_LENGTH) {
    return genericErrorResponse(isJson, 413, 'The request is too large. Please shorten your message and try again.', 'Request too large');
  }

  const rate = checkRateLimit(trustedClientIp(context));
  if (!rate.allowed) {
    const minutes = Math.max(1, Math.ceil(rate.retryAfterSeconds / 60));
    return genericErrorResponse(
      isJson,
      429,
      `You have sent several requests in a short time. Please wait about ${minutes} minute${minutes === 1 ? '' : 's'} and try again, or call the clinic on ${clinic.phoneDisplay}.`,
      'Too many requests',
    );
  }

  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    return genericErrorResponse(isJson, 400, 'We could not read the form. Please go back and try again.', 'Could not read the form');
  }

  if (rawText.length > MAX_BODY_LENGTH) {
    return genericErrorResponse(isJson, 413, 'The request is too large. Please shorten your message and try again.', 'Request too large');
  }

  let input: BookingInput;
  if (isJson) {
    try {
      const parsed: unknown = JSON.parse(rawText);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        throw new Error('Expected a JSON object');
      }
      input = parsed as BookingInput;
    } catch {
      return genericErrorResponse(isJson, 400, 'The request could not be read. Please go back and try again.', 'Could not read the form');
    }
  } else {
    input = Object.fromEntries(new URLSearchParams(rawText)) as BookingInput;
  }

  const honeypot = typeof input.website === 'string' ? input.website.trim() : '';
  if (honeypot) {
    return honeypotSuccess(isJson);
  }

  const startedRaw =
    typeof input.startedAt === 'string' || typeof input.startedAt === 'number'
      ? String(input.startedAt).trim()
      : '';
  if (startedRaw) {
    const startedAt = Number(startedRaw);
    if (Number.isFinite(startedAt)) {
      const elapsed = Date.now() - startedAt;
      if (elapsed < -MAX_CLOCK_SKEW_MS || elapsed > MAX_FORM_AGE_MS) {
        return formErrorResponse(
          isJson,
          { form: 'This form has expired. Please refresh the page, fill it in again and send it.' },
          422,
        );
      }
      if (elapsed < MIN_FILL_MS) {
        return formErrorResponse(
          isJson,
          { form: 'Please take a moment to check your details, then press “Request appointment” again.' },
          422,
        );
      }
    }
  }

  const validation = validateBooking(input);
  if (!validation.ok) {
    return formErrorResponse(isJson, validation.errors, 422);
  }

  const data = validation.data;

  let record: AppointmentRecord;
  try {
    record = await createAppointment(data);
  } catch (error) {
    console.error(
      '[appointments] Could not save appointment request:',
      error instanceof Error ? error.message : 'unknown database error',
    );
    return genericErrorResponse(
      isJson,
      500,
      `We could not save your request just now. Please try again in a moment, or call the clinic on ${clinic.phoneDisplay}.`,
      'Something went wrong',
    );
  }

  if (smtpConfigured()) {
    notifyNewAppointment(record)
      .then((result) => {
        if (!result.sent) console.warn(`[appointments] Email notification skipped for ${record.reference}: ${result.reason}`);
      })
      .catch((error: unknown) => {
        console.error(
          `[appointments] Email notification failed for ${record.reference}:`,
          error instanceof Error ? error.message : 'unknown mail error',
        );
      });
  }

  return successResponse(isJson, record.reference);
};
