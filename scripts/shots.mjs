// 用無頭 Chrome 截一個網址的首屏：桌機 1280×900、手機 375×812（2 倍解析度、模擬觸控）。
// 用法：npm run shots -- <網址> [輸出資料夾]　（輸出預設 ./shots，檔名 desktop.png、mobile.png）
// 為什麼不用內建瀏覽器面板：面板隱藏時截圖是舊畫面、requestAnimationFrame 會暫停（2026-11-30 retro）。
// 用獨立的暫存設定檔，不碰使用者的瀏覽器；Chrome 路徑可用 CHROME_PATH 指定。
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const [url, outDir = 'shots'] = process.argv.slice(2);
if (!url) {
  console.error('用法：npm run shots -- <網址> [輸出資料夾]');
  process.exit(1);
}

const VIEWPORTS = [
  { name: 'desktop', width: 1280, height: 900, deviceScaleFactor: 1, mobile: false },
  { name: 'mobile', width: 375, height: 812, deviceScaleFactor: 2, mobile: true },
];
/** 頁面載入後再等一下，讓字型與延遲載入的區塊畫完。 */
const SETTLE_MS = 1500;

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
const profile = mkdtempSync(join(tmpdir(), 'shots-'));
const chrome = spawn(chromePath, [
  '--headless=new',
  '--remote-debugging-port=0',
  `--user-data-dir=${profile}`,
  '--no-first-run',
  '--hide-scrollbars',
  'about:blank',
]);

try {
  const port = await waitForDevToolsPort(profile);
  mkdirSync(outDir, { recursive: true });
  for (const viewport of VIEWPORTS) {
    const file = resolve(outDir, `${viewport.name}.png`);
    await capture(port, viewport, file);
    console.log(file);
  }
} finally {
  chrome.kill();
  await sleep(500);
  rmSync(profile, { recursive: true, force: true });
}

// Chrome 選好埠號後寫進設定檔資料夾的 DevToolsActivePort。
async function waitForDevToolsPort(dir) {
  const file = join(dir, 'DevToolsActivePort');
  for (let i = 0; i < 100; i++) {
    if (existsSync(file)) {
      return readFileSync(file, 'utf8').split('\n')[0];
    }
    await sleep(100);
  }
  throw new Error('Chrome 沒有啟動遠端除錯埠');
}

async function capture(port, { name, ...metrics }, file) {
  const target = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json();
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

  await send('Emulation.setDeviceMetricsOverride', metrics);
  await send('Emulation.setTouchEmulationEnabled', { enabled: metrics.mobile });
  await send('Page.enable');
  const loaded = new Promise((done) =>
    socket.addEventListener('message', (event) => {
      if (JSON.parse(event.data).method === 'Page.loadEventFired') done();
    }),
  );
  await send('Page.navigate', { url });
  await loaded;
  await sleep(SETTLE_MS);
  const shot = await send('Page.captureScreenshot', { format: 'png' });
  writeFileSync(file, Buffer.from(shot.result.data, 'base64'));
  socket.close();
  console.error(`${name} ok`);
}
