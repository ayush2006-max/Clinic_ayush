import nodemailer from 'nodemailer';
import { doctorName } from '../../data/doctors';
import { serviceName } from '../../data/services';
import { TIME_LABELS, formatBookingDate } from '../booking-rules';
import type { AppointmentRecord } from './db';

export type NotifyResult = { sent: boolean; reason: string };

const clean = (value: string | undefined): string => (value ?? '').trim();

const recipients = (value: string): string[] =>
  value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);

export const smtpConfigured = (): boolean =>
  Boolean(clean(process.env.SMTP_HOST) && clean(process.env.APPOINTMENT_NOTIFY_TO));

export const buildNotification = (record: AppointmentRecord): { subject: string; text: string } => {
  const modeLabel =
    record.mode === 'online' ? 'Online consultation' : record.mode === 'to-confirm' ? 'To be confirmed' : 'In-clinic visit';

  const lines = [
    'New appointment request',
    '',
    `Reference: ${record.reference}`,
    `Received: ${record.createdAt}`,
    `Name: ${record.name}`,
    `Phone: ${record.phone}`,
    `Email: ${record.email || 'Not provided'}`,
    `Service: ${serviceName(record.service)}`,
    `Doctor: ${doctorName(record.doctor)}`,
    `Preferred date: ${formatBookingDate(record.preferredDate)} (${record.preferredDate})`,
    `Preferred time: ${TIME_LABELS[record.preferredTime]} (${record.preferredTime})`,
    `Visit type: ${modeLabel}`,
    `Message: ${record.message || '-'}`,
    '',
    'This is a request only. Call the patient to confirm the doctor and slot.',
  ];

  return {
    subject: `New appointment request ${record.reference}`,
    text: lines.join('\n'),
  };
};

export const notifyNewAppointment = async (record: AppointmentRecord): Promise<NotifyResult> => {
  const host = clean(process.env.SMTP_HOST);
  const to = recipients(clean(process.env.APPOINTMENT_NOTIFY_TO));
  if (!host || to.length === 0) {
    return { sent: false, reason: 'disabled' };
  }

  const port = Number.parseInt(clean(process.env.SMTP_PORT) || '587', 10) || 587;
  const secure = /^(1|true|yes)$/i.test(clean(process.env.SMTP_SECURE));
  const user = clean(process.env.SMTP_USER);
  const pass = clean(process.env.SMTP_PASS);
  const from = clean(process.env.SMTP_FROM) || 'Vatsalya Family Clinic <no-reply@vatsalyaclinic.in>';

  const transport = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: user ? { user, pass } : undefined,
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 15000,
  });

  const { subject, text } = buildNotification(record);

  await transport.sendMail({
    from,
    to,
    subject,
    text,
    replyTo: record.email || undefined,
  });

  return { sent: true, reason: 'sent' };
};
