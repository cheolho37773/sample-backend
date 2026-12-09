// 샘플 백엔드: /healthz, /api/hello(DB 기록), /api/visits(DB 조회)
import http from 'node:http';

export function log(level, msg, extra = {}) {
  // 한 줄 JSON 로그 (Loki에서 검색하기 쉽게). 비밀값은 남기지 않음
  console.log(JSON.stringify({ time: new Date().toISOString(), level, msg, ...extra }));
}

export function createServer({ db }) {
  return http.createServer(async (req, res) => {
    const send = (code, body) => {
      res.writeHead(code, { 'content-type': 'application/json' });
      res.end(JSON.stringify(body));
    };
    try {
      if (req.method === 'GET' && req.url === '/healthz') return send(200, { ok: true });
      if (req.method === 'GET' && req.url === '/api/hello') {
        const { rows } = await db.query('INSERT INTO visits DEFAULT VALUES RETURNING id');
        log('info', 'visit recorded', { id: rows[0].id });
        return send(200, { message: 'hello from sample-backend', visit: rows[0].id, version: process.env.APP_VERSION ?? 'dev' });
      }
      if (req.method === 'GET' && req.url === '/api/visits') {
        const { rows } = await db.query('SELECT count(*)::int AS count FROM visits');
        return send(200, rows[0]);
      }
      return send(404, { error: 'not found' });
    } catch (err) {
      log('error', 'request failed', { url: req.url, error: err.message });
      return send(500, { error: 'internal error' });
    }
  });
}
