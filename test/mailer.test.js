import test from 'node:test';
import assert from 'node:assert/strict';
import { buildTransportOptions, toAttachment } from '../src/mailer.js';

test('TLS uses a secure connection on port 465', () => {
  const options = buildTransportOptions({ host: 'smtp.test', security: 'tls' });
  assert.equal(options.secure, true);
  assert.equal(options.port, 465);
});

test('STARTTLS is required by default', () => {
  assert.equal(buildTransportOptions({ host: 'smtp.test' }).requireTLS, true);
});

test('a Gladys image becomes an attachment', () => {
  const [file] = toAttachment('image/png;base64,aGVsbG8=');
  assert.equal(file.filename, 'image.png');
  assert.equal(file.content.toString(), 'hello');
});
