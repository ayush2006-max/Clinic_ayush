import { chmodSync, existsSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { randomInt } from 'node:crypto';
import type { BookingData } from '../booking-rules';

export type AppointmentMode = 'in-clinic' | 'online' | 'to-confirm';

export type AppointmentRecord = BookingData & {
  reference: string;
  createdAt: string;
  mode: AppointmentMode;
  status: string;
};

type DbGlobal = typeof globalThis & { __vatsalyaClinicDb?: DatabaseSync };

const REFERENCE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export const dataDir = (): string => path.resolve(process.env.DATA_DIR || './var/data');

export const databasePath = (): string => path.join(dataDir(), 'appointments.db');

export const modeForService = (service: string): AppointmentMode => {
  if (service === 'online-consultation') return 'online';
  if (service === 'not-sure') return 'to-confirm';
  return 'in-clinic';
};

const randomToken = (length: number): string => {
  let token = '';
  for (let index = 0; index < length; index += 1) {
    token += REFERENCE_ALPHABET[randomInt(0, REFERENCE_ALPHABET.length)];
  }
  return token;
};

export const newReference = (): string => `VC-${randomToken(6)}`;

const initialise = (): DatabaseSync => {
  const dir = dataDir();
  const file = databasePath();
  const isNew = !existsSync(file);

  mkdirSync(dir, { recursive: true });
  const db = new DatabaseSync(file);

  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA synchronous = NORMAL;
    PRAGMA busy_timeout = 5000;

    CREATE TABLE IF NOT EXISTS appointments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      reference TEXT NOT NULL UNIQUE,
      created_at TEXT NOT NULL,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL DEFAULT '',
      service TEXT NOT NULL,
      doctor TEXT NOT NULL,
      preferred_date TEXT NOT NULL,
      time_choice TEXT NOT NULL,
      mode TEXT NOT NULL,
      message TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'new'
    );

    CREATE INDEX IF NOT EXISTS idx_appointments_created_at ON appointments (created_at);
    CREATE INDEX IF NOT EXISTS idx_appointments_status ON appointments (status);
  `);

  try {
    chmodSync(dir, 0o700);
    if (isNew) chmodSync(file, 0o600);
  } catch {
  }

  return db;
};

export const getDb = (): DatabaseSync => {
  const scope = globalThis as DbGlobal;
  if (!scope.__vatsalyaClinicDb) {
    scope.__vatsalyaClinicDb = initialise();
  }
  return scope.__vatsalyaClinicDb;
};

export const createAppointment = (data: BookingData, now: Date = new Date()): AppointmentRecord => {
  const db = getDb();
  const insert = db.prepare(`
    INSERT INTO appointments
      (reference, created_at, name, phone, email, service, doctor, preferred_date, time_choice, mode, message, status)
    VALUES
      (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'new')
  `);

  for (let attempt = 0; attempt < 6; attempt += 1) {
    const reference = newReference();
    const createdAt = now.toISOString();
    const mode = modeForService(data.service);

    try {
      insert.run(
        reference,
        createdAt,
        data.name,
        data.phone,
        data.email,
        data.service,
        data.doctor,
        data.preferredDate,
        data.preferredTime,
        mode,
        data.message,
      );
      return { ...data, reference, createdAt, mode, status: 'new' };
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      if (/UNIQUE/i.test(message) && attempt < 5) continue;
      throw error;
    }
  }

  throw new Error('Could not allocate a unique appointment reference.');
};
