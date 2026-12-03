// 用無頭 Chrome 把網址印成 A4 PDF（邊界以頁面的 @page 為準、不加頁首頁尾、不印背景），印出頁數；列印版最多 2 頁。
// 用法：npm run print-pdf -- <網址> <輸出.pdf> ["額外 CSS"]
// 額外 CSS 選填：做草稿時插進頁面，不改原始碼（例如比較印與不印某個區塊）。
// 用獨立的暫存設定檔，不碰平常用的 Chrome 設定檔；Chrome 路徑可用 CHROME_PATH 指定（例如換成 Edge）。
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [url, out, extraCss = ''] = process.argv.slice(2);
if (!url || !out) {
  console.error('用法：npm run print-pdf -- <網址> <輸出.pdf> ["額外 CSS"]');
  process.exit(1);
}

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
];
const chromePath = CHROME_CANDIDATES.find((path) => path && existsSync(path));
if (!chromePath) {
  console.error('找不到 Chrome 或 Edge，請用 CHROME_PATH 指定執行檔路徑。');
  process.exit(1);
}

const sleep = (ms) => new Promise((done) => setTimeout(done, ms));
const profile = mkdtempSync(join(tmpdir(), 'printpdf-'));
const chrome = spawn(chromePath, [
  '--headless=new',
  '--remote-debugging-port=0',
  `--user-data-dir=${profile}`,
  '--no-first-run',
  'about:blank',
]);

try {
  const file = join(profile, 'DevToolsActivePort');
  for (let i = 0; i < 100 && !existsSync(file); i++) await sleep(100);
  const port = readFileSync(file, 'utf8').split('\n')[0];
  const target = await (
    await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })
  ).json();
  const socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((open) => socket.addEventListener('open', open, { once: true }));
  let id = 0;
  const pending = new Map();
  socket.addEventListener('message', (event) => {
    const message = JSON.parse(event.data);
    pending.get(message.id)?.(message);
    pending.delete(message.id);
  });
  const send = (method, params = {}) =>
    new Promise((done) => {
      pending.set(++id, done);
      socket.send(JSON.stringify({ id, method, params }));
    });
  await send('Page.enable');
  const loaded = new Promise((done) =>
    socket.addEventListener('message', (event) => {
      if (JSON.parse(event.data).method === 'Page.loadEventFired') done();
    }),
  );
  await send('Page.navigate', { url });
  await loaded;
  await sleep(2000);
  if (extraCss) {
    await send('Runtime.evaluate', {
      expression: `document.head.insertAdjacentHTML('beforeend', ${JSON.stringify(`<style>${extraCss}</style>`)})`,
    });
    await sleep(300);
  }
  // A4、Chrome 的「預設」邊界約 0.4 吋；@page 有指定邊界時以 CSS 為準。
  const pdf = await send('Page.printToPDF', {
    paperWidth: 8.27,
    paperHeight: 11.69,
    marginTop: 0.4,
    marginBottom: 0.4,
    marginLeft: 0.4,
    marginRight: 0.4,
    preferCSSPageSize: true,
    displayHeaderFooter: false,
    printBackground: false,
  });
  if (!pdf.result) throw new Error(JSON.stringify(pdf));
  const bytes = Buffer.from(pdf.result.data, 'base64');
  writeFileSync(out, bytes);
  const pages = (bytes.toString('latin1').match(/\/Type\s*\/Page[^s]/g) ?? []).length;
  console.log(`${out}：${pages} 頁`);
  socket.close();
} finally {
  chrome.kill();
  await sleep(500);
  rmSync(profile, { recursive: true, force: true });
}
