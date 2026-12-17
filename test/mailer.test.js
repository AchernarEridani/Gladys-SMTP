import { test } from 'node:test';
import assert from 'node:assert/strict';
import { transportOptions } from '../src/mailer.js';

test('each encryption mode sets its TLS behaviour and default port', () => {
  const options = (security) => transportOptions({ host: 'smtp.test', security });
  assert.equal(options('tls').secure, true);
  assert.equal(options('tls').port, 465);
  assert.equal(options('starttls').requireTLS, true);
  assert.equal(options(undefined).port, 587);
  assert.equal(options('none').ignoreTLS, true);
});

test('a missing server is reported', () => {
  assert.throws(() => transportOptions({}), /not configured/);
});
