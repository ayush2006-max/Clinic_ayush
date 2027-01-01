import { index, pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

export const appointments = pgTable(
  'appointments',
  {
    id: serial('id').primaryKey(),
    reference: text('reference').notNull().unique(),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
    name: text('name').notNull(),
    phone: text('phone').notNull(),
    email: text('email').notNull().default(''),
    service: text('service').notNull(),
    doctor: text('doctor').notNull(),
    preferredDate: text('preferred_date').notNull(),
    timeChoice: text('time_choice').notNull(),
    mode: text('mode').notNull(),
    message: text('message').notNull().default(''),
    status: text('status').notNull().default('new'),
  },
  (table) => [
    index('idx_appointments_created_at').on(table.createdAt),
    index('idx_appointments_status').on(table.status),
  ],
);

export type AppointmentRow = typeof appointments.$inferSelect;
