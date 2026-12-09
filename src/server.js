import pg from 'pg';
import { createServer, log } from './app.js';

// 접속 정보는 차트가 주입하는 PGHOST/PGPORT/PGDATABASE/PGUSER/PGPASSWORD 사용
const db = new pg.Pool({ max: 5, idleTimeoutMillis: 30000 });
const port = Number(process.env.PORT ?? 8080);
const server = createServer({ db });
server.listen(port, () => log('info', 'listening', { port }));

for (const sig of ['SIGTERM', 'SIGINT']) {
  process.on(sig, () => {
    log('info', 'shutting down', { signal: sig });
    server.close(() => db.end().then(() => process.exit(0)));
    setTimeout(() => process.exit(1), 10000).unref();
  });
}
