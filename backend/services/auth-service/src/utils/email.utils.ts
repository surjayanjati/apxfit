import nodemailer from 'nodemailer';
import { emailConfig, emailFrom } from '../config/emailConfig';
import { renderTemplate, type TemplateName } from '../templates/emailTemplates';

export interface SendEmailOptions {
  text?: string;
  html?: string;
  template?: TemplateName;
  variables?: Record<string, string>;
}

export interface SendEmailResult {
  success: boolean;
  error?: string;
}

/**
 * Send one email. Third arg: plain text (string) or options (text, html, template + variables).
 * Returns { success: true } or { success: false, error }.
 */
export async function sendEmail(
  to: string,
  subject: string,
  textOrOptions?: string | SendEmailOptions
): Promise<SendEmailResult> {
  try {
    const options: SendEmailOptions =
      typeof textOrOptions === 'string' ? { text: textOrOptions } : textOrOptions ?? {};
    const { text, html, template, variables = {} } = options;

    let htmlBody = html;
    if (template) htmlBody = renderTemplate(template, variables);

    const transporter = nodemailer.createTransport({
      host: emailConfig.host,
      port: emailConfig.port,
      secure: emailConfig.secure,
      auth: { user: emailConfig.auth.user, pass: emailConfig.auth.pass },
    });

    await transporter.sendMail({
      from: emailFrom,
      to,
      subject,
      ...(text && { text }),
      ...(htmlBody && { html: htmlBody }),
    });

    return { success: true };
  } catch (err) {
    const error = err instanceof Error ? err.message : 'Unknown error';
    console.error('Email send failed:', error);
    return { success: false, error };
  }
}
