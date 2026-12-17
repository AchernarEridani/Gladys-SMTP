import { GladysIntegration, logger } from '@gladysassistant/integration-sdk';
import { sendEmail, verifySmtp } from './src/mailer.js';

const gladys = new GladysIntegration();

async function checkConnection() {
  try {
    await verifySmtp(gladys.config);
    await gladys.setConnectionStatus(true);
  } catch (error) {
    logger.warn(`SMTP check failed: ${error.message}`);
    await gladys.setConnectionStatus(false, {
      en: `SMTP error: ${error.message}`.slice(0, 200),
      fr: `Erreur SMTP : ${error.message}`.slice(0, 200),
    });
  }
}

// "Send a message" from Gladys: each user has their own address (contact_schema).
gladys.onSendMessage(async (contact, message) => {
  await sendEmail(gladys.config, { to: contact.email, text: message.text, file: message.file });
});

// Scene action: free recipient and subject.
gladys.onSceneAction('send_email', async ({ to, subject, body }) => {
  await sendEmail(gladys.config, { to, subject, text: body });
});

// Test button on the configuration screen.
gladys.onAction('test_email', async ({ to }) => {
  await sendEmail(gladys.config, {
    to,
    subject: 'Test Gladys',
    text: 'Gladys Assistant: your email integration works.',
  });
  return { en: `Email sent to ${to}`, fr: `Email envoyé à ${to}` };
});

gladys.onConfigUpdated(checkConnection);
gladys.on('connected', () => {
  checkConnection().catch((error) => logger.warn(error.message));
});

gladys.handleShutdown();
await gladys.connect();
