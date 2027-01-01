#!/usr/bin/env node
import { existsSync } from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const args = process.argv.slice(2);

const flagValue = (name) => {
  const index = args.indexOf(name);
  return index >= 0 ? args[index + 1] : undefined;
};

const hasFlag = (name) => args.includes(name);

if (hasFlag('--help') || hasFlag('-h')) {
  console.log(`Usage: npm run appointments:list -- [options]

Options:
  --status <status>   Filter by status (for example: new, confirmed, cancelled)
  --limit <n>         Maximum rows to show (default: 50)
  --all               Show every matching row (ignore --limit)
  --json              Print raw JSON instead of a table

The database is read from DATA_DIR (default: ./var/data).`);
  process.exit(0);
}

const dataDir = path.resolve(process.env.DATA_DIR || './var/data');
const dbPath = path.join(dataDir, 'appointments.db');

if (!existsSync(dbPath)) {
  console.error(`No appointments database found at ${dbPath}`);
  console.error('Set DATA_DIR if the database lives somewhere else. It is created automatically after the first request.');
  process.exit(1);
}

const status = flagValue('--status')?.trim();
let limit = 50;

if (!hasFlag('--all')) {
  const rawLimit = flagValue('--limit');
  if (rawLimit !== undefined) {
    const parsed = Number.parseInt(rawLimit, 10);
    if (!Number.isFinite(parsed) || parsed < 1) {
      console.error('--limit must be a positive whole number.');
      process.exit(1);
    }
    limit = parsed;
  }
}

const db = new DatabaseSync(dbPath, { readOnly: true });

try {
  const columns = `reference, created_at, status, name, phone, email, service, doctor,
    preferred_date, time_choice, mode, message`;

  const where = status ? 'WHERE status = ?' : '';
  const params = status ? [status] : [];

  let rows;
  if (hasFlag('--all')) {
    rows = db.prepare(`SELECT ${columns} FROM appointments ${where} ORDER BY created_at DESC, id DESC`).all(...params);
  } else {
    rows = db
      .prepare(`SELECT ${columns} FROM appointments ${where} ORDER BY created_at DESC, id DESC LIMIT ?`)
      .all(...params, limit);
  }

  if (hasFlag('--json')) {
    console.log(JSON.stringify(rows, null, 2));
  } else if (rows.length === 0) {
    console.log(status ? `No appointments with status "${status}".` : 'No appointment requests yet.');
  } else {
    console.log(`${rows.length} appointment request${rows.length === 1 ? '' : 's'} (newest first):\n`);
    for (const row of rows) {
      console.log(`Reference: ${row.reference}   Status: ${row.status}   Received: ${row.created_at}`);
      console.log(`  Patient:   ${row.name} · ${row.phone}${row.email ? ` · ${row.email}` : ''}`);
      console.log(`  Requested: ${row.service} · ${row.doctor} · ${row.preferred_date} · ${row.time_choice} (${row.mode})`);
      if (row.message) console.log(`  Message:   ${row.message}`);
      console.log('');
    }
  }
} finally {
  db.close();
}
