/* Serves the site on this computer only, for previews that can't open it
   from disk (the Claude app's browser pane). No dependencies - needs Node.

     node tools/serve.mjs          http://localhost:8080
     PORT=9000 node tools/serve.mjs

   Opening index.html straight from disk still works and stays the main way:
   the guide must never need this server (no fetch(), see CLAUDE.md). */

import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(new URL('../', import.meta.url)));
const PORT = Number(process.env.PORT) || 8080;
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.md': 'text/plain; charset=utf-8',
  '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.gif': 'image/gif', '.svg': 'image/svg+xml', '.ico': 'image/x-icon',
};

createServer(async (req, res) => {
  const send = (code, text) => { res.writeHead(code, { 'Content-Type': 'text/plain; charset=utf-8' }); res.end(text); };
  let path;
  try { path = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch { return send(400, 'Bad address'); }
  let file = normalize(join(ROOT, path));
  /* Stay inside the repo, and keep hidden files (.git, .todo) out */
  if (file !== ROOT && !file.startsWith(ROOT + sep)) return send(403, 'Forbidden');
  if (file.slice(ROOT.length).split(sep).some(part => part.startsWith('.'))) return send(404, 'Not found');
  try {
    if ((await stat(file)).isDirectory()) file = join(file, 'index.html');
    const body = await readFile(file);
    res.writeHead(200, { 'Content-Type': TYPES[extname(file).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    res.end(body);
  } catch { send(404, 'Not found'); }
}).listen(PORT, '127.0.0.1', () => console.log(`Raid Guides on http://localhost:${PORT} - Ctrl+C to stop`));
