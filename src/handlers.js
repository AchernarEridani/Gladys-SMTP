import { logger } from '@gladysassistant/integration-sdk';
import { sendEmail, verifyServer } from './mailer.js';

// Kept out of index.js so the tests can run it against a fake Gladys.
export function registerHandlers(gladys) {
  async function reportStatus() {
    try {
      await verifyServer(gladys.config);
      await gladys.setConnectionStatus(true);
    } catch (error) {
      logger.warn(`SMTP check failed: ${error.message}`);
      await gladys.setConnectionStatus(false, {
        en: `SMTP error: ${error.message}`.slice(0, 200),
        fr: `Erreur SMTP : ${error.message}`.slice(0, 200),
      });
    }
  }

  // Gladys "send a message": the address comes from the user's contact_schema.
  gladys.onSendMessage(async (contact, message) => {
    await sendEmail(gladys.config, { to: contact.email, text: message.text, file: message.file });
  });

  gladys.onSceneAction('send_email', async ({ to, subject, body }) => {
    await sendEmail(gladys.config, { to, subject, text: body });
  });

  gladys.onAction('test_email', async ({ to }) => {
    await sendEmail(gladys.config, {
      to,
      subject: 'Test Gladys',
      text: 'Gladys Assistant: your email integration works.',
    });
    return { en: `Email sent to ${to}`, fr: `Email envoyé à ${to}` };
  });

  gladys.onConfigUpdated(reportStatus);
  gladys.on('connected', () => {
    reportStatus().catch((error) => logger.warn(error.message));
  });
}
