import { randomInt } from 'node:crypto';
import { desc, eq, lt } from 'drizzle-orm';
import { db } from '../../../db';
import { appointments, type AppointmentRow } from '../../../db/schema';
import type { BookingData, PreferredTime } from '../booking-rules';

export type AppointmentMode = 'in-clinic' | 'online' | 'to-confirm';

export type AppointmentRecord = BookingData & {
  reference: string;
  createdAt: string;
  mode: AppointmentMode;
  status: string;
};

const REFERENCE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export const newReference = (): string => {
  let token = '';
  for (let index = 0; index < 6; index += 1) {
    token += REFERENCE_ALPHABET[randomInt(0, REFERENCE_ALPHABET.length)];
  }
  return `VC-${token}`;
};

export const modeForService = (service: string): AppointmentMode => {
  if (service === 'tele-consultation') return 'online';
  if (service === 'not-sure') return 'to-confirm';
  return 'in-clinic';
};

const toRecord = (row: AppointmentRow): AppointmentRecord => ({
  reference: row.reference,
  createdAt: row.createdAt.toISOString(),
  name: row.name,
  phone: row.phone,
  email: row.email,
  service: row.service,
  doctor: row.doctor,
  preferredDate: row.preferredDate,
  preferredTime: row.timeChoice as PreferredTime,
  message: row.message,
  mode: row.mode as AppointmentMode,
  status: row.status,
});

export const createAppointment = async (data: BookingData, now: Date = new Date()): Promise<AppointmentRecord> => {
  for (let attempt = 0; attempt < 6; attempt += 1) {
    const reference = newReference();
    try {
      const [row] = await db
        .insert(appointments)
        .values({
          reference,
          createdAt: now,
          name: data.name,
          phone: data.phone,
          email: data.email,
          service: data.service,
          doctor: data.doctor,
          preferredDate: data.preferredDate,
          timeChoice: data.preferredTime,
          mode: modeForService(data.service),
          message: data.message,
        })
        .returning();
      return toRecord(row);
    } catch (error) {
      const code =
        (error as { code?: string }).code ??
        ((error as { cause?: { code?: string } }).cause?.code ?? '');
      if (code === '23505' && attempt < 5) continue;
      throw error;
    }
  }

  throw new Error('Could not allocate a unique appointment reference.');
};

export const listAppointments = async (options: { status?: string; limit?: number } = {}): Promise<AppointmentRecord[]> => {
  const query = db
    .select()
    .from(appointments)
    .orderBy(desc(appointments.createdAt), desc(appointments.id));

  const rows = options.status
    ? await query.where(eq(appointments.status, options.status)).limit(options.limit ?? 50)
    : await query.limit(options.limit ?? 50);

  return rows.map(toRecord);
};

export const purgeAppointmentsOlderThan = async (days: number): Promise<number> => {
  const cutoff = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
  const deleted = await db
    .delete(appointments)
    .where(lt(appointments.createdAt, cutoff))
    .returning({ reference: appointments.reference });
  return deleted.length;
};
