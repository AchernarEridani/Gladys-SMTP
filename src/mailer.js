import nodemailer from 'nodemailer';

export function buildTransportOptions(config = {}) {
  const { host, port, security = 'starttls', username, password } = config;
  if (!host) {
    throw new Error('SMTP server is not configured');
  }
  return {
    host: host.trim(),
    port: Number(port) || (security === 'tls' ? 465 : 587),
    secure: security === 'tls',
    requireTLS: security === 'starttls',
    ignoreTLS: security === 'none',
    auth: username ? { user: username, pass: password } : undefined,
    connectionTimeout: 4000,
    greetingTimeout: 4000,
    socketTimeout: 10000,
  };
}

// Gladys sends images as "image/png;base64,xxxx" (with or without "data:").
export function toAttachment(file) {
  if (!file) return [];
  const match = /^(?:data:)?([\w/+.-]+);base64,(.*)$/s.exec(file);
  const contentType = match ? match[1] : 'image/jpeg';
  const extension = contentType.split('/')[1].replace('jpeg', 'jpg');
  return [
    {
      filename: `image.${extension}`,
      content: Buffer.from(match ? match[2] : file, 'base64'),
      contentType,
    },
  ];
}

export async function verifySmtp(config) {
  await nodemailer.createTransport(buildTransportOptions(config)).verify();
}

export async function sendEmail(config, { to, subject, text, file }) {
  if (!to) {
    throw new Error('No recipient email address');
  }
  const from = config.from || config.username;
  if (!from) {
    throw new Error('No sender address configured');
  }
  await nodemailer.createTransport(buildTransportOptions(config)).sendMail({
    from,
    to,
    subject: subject || config.subject || 'Gladys Assistant',
    text: text || '',
    attachments: toAttachment(file),
  });
}
