import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from '../src/app.js';

const fakeDb = { query: async (sql) => (sql.startsWith('INSERT') ? { rows: [{ id: 1 }] } : { rows: [{ count: 1 }] }) };

async function get(server, path) {
  await new Promise((r) => server.listen(0, r));
  const { port } = server.address();
  try {
    const res = await fetch(`http://127.0.0.1:${port}${path}`);
    return { status: res.status, body: await res.json() };
  } finally {
    server.close();
  }
}

test('healthz 200', async () => {
  const r = await get(createServer({ db: fakeDb }), '/healthz');
  assert.equal(r.status, 200);
});
test('hello가 방문을 기록', async () => {
  const r = await get(createServer({ db: fakeDb }), '/api/hello');
  assert.equal(r.body.visit, 1);
});
test('없는 경로 404', async () => {
  const r = await get(createServer({ db: fakeDb }), '/nope');
  assert.equal(r.status, 404);
});
