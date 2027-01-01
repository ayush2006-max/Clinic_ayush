import { clinic } from '../../data/clinic';

export const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

export type FallbackPageInput = {
  title: string;
  eyebrow?: string;
  heading: string;
  message: string;
  errors?: string[];
  status: number;
};

export const fallbackPage = ({ title, eyebrow = 'Appointment request', heading, message, errors = [], status }: FallbackPageInput): Response => {
  const errorList = errors.length
    ? `<ul class="errors">${errors.map((error) => `<li>${escapeHtml(error)}</li>`).join('')}</ul>`
    : '';

  const html = `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="robots" content="noindex" />
<title>${escapeHtml(title)} | ${escapeHtml(clinic.name)}</title>
<link rel="stylesheet" href="/fallback.css" />
</head>
<body>
<main class="fallback">
  <div class="fallback-card">
    <p class="eyebrow">${escapeHtml(eyebrow)}</p>
    <h1>${escapeHtml(heading)}</h1>
    <p class="lead">${escapeHtml(message)}</p>
    ${errorList}
    <div class="actions">
      <a class="button" href="/book/">Back to the appointment form</a>
      <a class="button button--ghost" href="${escapeHtml(clinic.phoneHref)}">Call ${escapeHtml(clinic.phoneDisplay)}</a>
    </div>
    <p class="note">For anything urgent, call <a href="tel:108">108</a> or go to the nearest hospital emergency department.</p>
  </div>
</main>
</body>
</html>`;

  return new Response(html, {
    status,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
};
