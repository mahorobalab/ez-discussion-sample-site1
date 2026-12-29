import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const PORT = 28791;
const dir = path.dirname(fileURLToPath(import.meta.url));

http
  .createServer((req, res) => {
    const reqHost = (req.headers.host || 'localhost').split(':')[0];
    const html = fs
      .readFileSync(path.join(dir, 'index.html'), 'utf-8')
      .replaceAll('http://localhost:28790', `http://${reqHost}:28790`);
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(html);
  })
  .listen(PORT, '0.0.0.0', () => {
    console.log(`Sample Site 1 running at http://localhost:${PORT} (LAN accessible)`);
  });
