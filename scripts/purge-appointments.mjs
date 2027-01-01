#!/usr/bin/env node
import { getDatabase } from '@netlify/database';

const args = process.argv.slice(2);

const flagValue = (name) => {
  const index = args.indexOf(name);
  return index >= 0 ? index + 1 < args.length ? args[index + 1] : undefined : undefined;
};

const hasFlag = (name) => args.includes(name);

if (hasFlag('--help') || hasFlag('-h')) {
  console.log(`Usage: npm run appointments:purge -- [options]

Deletes appointment requests older than a number of days from the Netlify Database.

Options:
  --days <n>   Keep requests newer than n days (default: 90)
  --yes        Actually delete. Without this flag, only a dry-run count is shown.`);
  process.exit(0);
}

const rawDays = flagValue('--days') ?? '90';
const days = Number.parseInt(rawDays, 10);

if (!Number.isFinite(days) || days < 1) {
  console.error('--days must be a positive whole number.');
  process.exit(1);
}

const cutoff = new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();
const db = getDatabase();

try {
  const [countRow] = await db
    .sql`SELECT COUNT(*)::int AS count FROM appointments WHERE created_at < ${cutoff}`;
  const count = Number(countRow?.count ?? 0);

  if (!hasFlag('--yes')) {
    console.log(
      `Dry run: ${count} request${count === 1 ? '' : 's'} created before ${cutoff} would be deleted (older than ${days} days).`,
    );
    console.log('Run again with --yes to delete them.');
    process.exit(0);
  }

  const result = await db.sql`DELETE FROM appointments WHERE created_at < ${cutoff}`;
  console.log(
    `Deleted ${result.length} request${result.length === 1 ? '' : 's'} created before ${cutoff}.`,
  );
} catch (error) {
  console.error('Could not purge appointments from the Netlify Database.');
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
}
