export type TemplateName = 'otp' | 'welcome' | 'reset-password';

const templates: Record<TemplateName, string> = {
  otp: `
    <div style="font-family: sans-serif; max-width: 480px;">
      <h2>Your verification code</h2>
      <p>Use the code below to verify your email:</p>
      <p style="font-size: 24px; font-weight: bold; letter-spacing: 4px;">{{code}}</p>
      <p style="color: #666;">This code expires in {{expiresIn}}.</p>
    </div>
  `,
  welcome: `
    <div style="font-family: sans-serif; max-width: 480px;">
      <h2>Welcome, {{name}}!</h2>
      <p>Thanks for signing up. We're glad to have you.</p>
    </div>
  `,
  'reset-password': `
    <div style="font-family: sans-serif; max-width: 480px;">
      <h2>Reset your password</h2>
      <p>Click the link below to reset your password:</p>
      <p><a href="{{resetUrl}}">Reset password</a></p>
      <p style="color: #666;">This link expires in {{expiresIn}}.</p>
    </div>
  `,
};

export function renderTemplate(
  name: TemplateName,
  variables: Record<string, string>
): string {
  let html = templates[name] ?? '';
  for (const [k, v] of Object.entries(variables)) {
    html = html.replace(new RegExp(`\\{\\{${k}\\}\\}`, 'g'), v);
  }
  return html.replace(/\{\{\w+\}\}/g, '').trim();
}
