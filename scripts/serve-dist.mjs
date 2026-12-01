// 在本機提供 `ng build` 的產物，給截圖（npm run shots）、列印（npm run print-pdf）與手機預覽的 tunnel 用。
// 用法：npm run serve:dist -- [port]（預設 4400；先跑 npx ng build，改了程式要重新 build）
// 網址路徑對上 index.html 的 <base href>（例如 /resume-website/），JS、CSS 才不會 404。
// 為什麼不用 dev server：Remote Control 遠端操作時 preview_start 會卡住；ng serve 接 tunnel 時手機白畫面（2026-12-01 ticket 19 retro）。
import { existsSync, readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize, resolve } from 'node:path';

const port = Number(process.argv[2] ?? 4400);
const root = resolve('dist/resume-website/browser');
const indexFile = join(root, 'index.html');
if (!existsSync(indexFile)) {
  console.error('找不到 build 產物，先跑 npx ng build。');
  process.exit(1);
}
const base = readFileSync(indexFile, 'utf8').match(/<base href="([^"]*)"/)?.[1] ?? '/';

const CONTENT_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
};

createServer((request, response) => {
  const path = decodeURIComponent(new URL(request.url ?? '/', 'http://localhost').pathname);
  if (!path.startsWith(base)) {
    response.writeHead(302, { location: base }).end();
    return;
  }
  const file = resolveFile(path.slice(base.length));
  if (!file) {
    response.writeHead(404).end('Not found');
    return;
  }
  response.writeHead(200, {
    'content-type': CONTENT_TYPES[extname(file)] ?? 'application/octet-stream',
  });
  response.end(readFileSync(file));
}).listen(port, '127.0.0.1', () => {
  console.log(`http://127.0.0.1:${port}${base}`);
});

// 資料夾找 index.html（預先產生的路由都是資料夾）；找不到的頁面路徑交給 Angular 路由，找不到的檔案回 404。
function resolveFile(relativePath) {
  const target = normalize(join(root, relativePath));
  if (!target.startsWith(root)) {
    return null;
  }
  if (existsSync(target) && statSync(target).isFile()) {
    return target;
  }
  const folderIndex = join(target, 'index.html');
  if (existsSync(folderIndex)) {
    return folderIndex;
  }
  return extname(target) ? null : indexFile;
}
