const host = process.env.EMAIL_HOST ?? 'localhost';
const port = parseInt(process.env.EMAIL_PORT ?? '587', 10);
const secure = process.env.EMAIL_SECURE === 'true';
const user = process.env.EMAIL_USER ?? '';
const pass = process.env.EMAIL_PASS ?? '';

export const emailConfig = {
  host,
  port,
  secure,
  auth: { user, pass },
} as const;

export const emailFrom = user || 'noreply@localhost';
