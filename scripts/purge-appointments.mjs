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
  console.log(`Usage: npm run appointments:purge -- [options]

Deletes appointment requests older than a number of days.

Options:
  --days <n>   Keep requests newer than n days (default: 90)
  --yes        Actually delete. Without this flag, only a dry-run count is shown.

The database is read from DATA_DIR (default: ./var/data).
Back up the database file before running a purge.`);
  process.exit(0);
}

const rawDays = flagValue('--days') ?? '90';
const days = Number.parseInt(rawDays, 10);

if (!Number.isFinite(days) || days < 1) {
  console.error('--days must be a positive whole number.');
  process.exit(1);
}

const dataDir = path.resolve(process.env.DATA_DIR || './var/data');
const dbPath = path.join(dataDir, 'appointments.db');

if (!existsSync(dbPath)) {
  console.error(`No appointments database found at ${dbPath}`);
  console.error('Nothing to purge.');
  process.exit(1);
}

const cutoff = new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();
const db = new DatabaseSync(dbPath);

try {
  const countRow = db.prepare('SELECT COUNT(*) AS count FROM appointments WHERE created_at < ?').get(cutoff);
  const count = Number(countRow?.count ?? 0);

  if (!hasFlag('--yes')) {
    console.log(
      `Dry run: ${count} request${count === 1 ? '' : 's'} created before ${cutoff} would be deleted (older than ${days} days).`,
    );
    console.log('Run again with --yes to delete them. Back up the database first.');
    process.exit(0);
  }

  const result = db.prepare('DELETE FROM appointments WHERE created_at < ?').run(cutoff);
  console.log(
    `Deleted ${Number(result.changes ?? 0)} request${Number(result.changes ?? 0) === 1 ? '' : 's'} created before ${cutoff}.`,
  );
  db.exec('PRAGMA wal_checkpoint(TRUNCATE)');
} finally {
  db.close();
}
