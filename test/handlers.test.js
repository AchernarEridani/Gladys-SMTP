// Fake Gladys (from the SDK) -> handlers -> minimal SMTP server on localhost.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:net';
import { createFakeGladys } from '@gladysassistant/integration-sdk/testing';
import { registerHandlers } from '../src/handlers.js';

async function setup(t) {
  const mails = [];
  const server = createServer((socket) => {
    let buffer = '';
    let data = null;
    socket.setEncoding('utf8');
    socket.write('220 test\r\n');
    socket.on('data', (chunk) => {
      buffer += chunk;
      let end;
      while ((end = buffer.indexOf('\r\n')) !== -1) {
        const line = buffer.slice(0, end);
        buffer = buffer.slice(end + 2);
        if (data !== null) {
          if (line === '.') {
            mails.push(data);
            data = null;
            socket.write('250 ok\r\n');
          } else data += `${line}\n`;
        } else if (line === 'DATA') {
          data = '';
          socket.write('354 go\r\n');
        } else if (line === 'QUIT') socket.end('221 bye\r\n');
        else socket.write('250 ok\r\n');
      }
    });
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));

  const gladys = createFakeGladys({
    config: {
      host: '127.0.0.1',
      port: server.address().port,
      security: 'none',
      from: 'gladys@example.com',
      subject: 'Maison',
    },
  });
  registerHandlers(gladys);
  await gladys.connect();
  t.after(async () => {
    await gladys.disconnect();
    server.close();
  });
  return { gladys, mails };
}

test('a Gladys message is emailed to the user, with its image', async (t) => {
  const { gladys, mails } = await setup(t);
  const ack = await gladys.fake.sendMessage(
    { email: 'alice@example.com' },
    { text: 'Hello', file: 'image/png;base64,aGVsbG8=' },
  );
  assert.equal(ack.success, true, ack.error);
  assert.match(mails[0], /To: alice@example\.com/);
  assert.match(mails[0], /Subject: Maison/);
  assert.match(mails[0], /filename=image\.png/);
});

test('the scene action sends the chosen subject and message', async (t) => {
  const { gladys, mails } = await setup(t);
  const ack = await gladys.fake.sceneAction('send_email', {
    to: 'bob@example.com',
    subject: 'Alerte',
    body: 'Porte ouverte',
  });
  assert.equal(ack.success, true, ack.error);
  assert.match(mails[0], /Subject: Alerte/);
  assert.match(mails[0], /Porte ouverte/);
});

test('the test button succeeds, and a missing recipient fails', async (t) => {
  const { gladys } = await setup(t);
  const ok = await gladys.fake.action('test_email', { to: 'bob@example.com' });
  assert.equal(ok.success, true, ok.error);
  const ko = await gladys.fake.sendMessage({}, { text: 'x', file: null });
  assert.equal(ko.success, false);
});
