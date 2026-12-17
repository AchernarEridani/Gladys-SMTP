import nodemailer from 'nodemailer';

const SECURITY = {
  starttls: { port: 587, secure: false, requireTLS: true },
  tls: { port: 465, secure: true },
  none: { port: 25, secure: false, ignoreTLS: true },
};

export function transportOptions(config = {}) {
  const host = String(config.host ?? '').trim();
  if (!host) throw new Error('SMTP server is not configured');
  const { port, ...security } = SECURITY[config.security] ?? SECURITY.starttls;
  return {
    host,
    ...security,
    port: Number(config.port) || port,
    auth: config.username ? { user: config.username, pass: config.password } : undefined,
    // Gladys only waits a few seconds for a message: fail early.
    connectionTimeout: 4000,
    greetingTimeout: 4000,
    socketTimeout: 10000,
  };
}

// Gladys sends images as "image/png;base64,xxxx", with or without "data:".
export function attachments(file) {
  if (!file) return [];
  const match = /^(?:data:)?image\/([\w+.-]+);base64,(.+)$/s.exec(file);
  if (!match) throw new Error('Unsupported image format');
  const [, subtype, data] = match;
  return [
    {
      filename: `image.${subtype === 'jpeg' ? 'jpg' : subtype}`,
      contentType: `image/${subtype}`,
      content: Buffer.from(data, 'base64'),
    },
  ];
}

export async function verifyServer(config) {
  await nodemailer.createTransport(transportOptions(config)).verify();
}

export async function sendEmail(config, { to, subject, text, file }) {
  if (!to?.trim()) throw new Error('No recipient email address');
  const from = config.from || config.username;
  if (!from) throw new Error('No sender address configured');
  await nodemailer.createTransport(transportOptions(config)).sendMail({
    from,
    to,
    subject: subject || config.subject || 'Gladys Assistant',
    text: text ?? '',
    attachments: attachments(file),
  });
}
