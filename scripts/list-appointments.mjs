#!/usr/bin/env node
import { getDatabase } from '@netlify/database';

const args = process.argv.slice(2);

const flagValue = (name) => {
  const index = args.indexOf(name);
  return index >= 0 ? index + 1 < args.length ? args[index + 1] : undefined : undefined;
};

const hasFlag = (name) => args.includes(name);

if (hasFlag('--help') || hasFlag('-h')) {
  console.log(`Usage: npm run appointments:list -- [options]

Options:
  --status <status>   Filter by status (for example: new, confirmed, cancelled)
  --limit <n>         Maximum rows to show (default: 50)
  --all               Show every matching row (ignore --limit)
  --json              Print raw JSON instead of a table

Reads from the Netlify Database. Locally, run under \`netlify dev\` or set NETLIFY_DB_URL.`);
  process.exit(0);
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

const db = getDatabase();

try {
  const columns = `reference, created_at, status, name, phone, email, service, doctor,
    preferred_date, time_choice, mode, message`;

  const rows = status
    ? await db.sql`SELECT ${db.sql.raw(columns)} FROM appointments WHERE status = ${status} ORDER BY created_at DESC, id DESC LIMIT ${limit}`
    : await db.sql`SELECT ${db.sql.raw(columns)} FROM appointments ORDER BY created_at DESC, id DESC LIMIT ${limit}`;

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
} catch (error) {
  console.error('Could not read appointments from the Netlify Database.');
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
}
