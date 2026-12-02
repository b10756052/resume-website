// 用無頭 Chrome 截一個網址的首屏：桌機 1280×900、手機 375×812（2 倍解析度、模擬觸控）。
// 用法：npm run shots -- <網址> [輸出資料夾] [--selector <CSS 選擇器>] [--click <CSS 選擇器>]
//        [--css <CSS 檔>] [--height <px>] [--scale <倍數>] [--print]
// （輸出預設 ./shots，檔名 desktop.png、mobile.png；--print 時是 print.png）
// --selector 改成只截符合的第一個元素（整個元素，超出首屏也截），比較某個區塊的草圖時用，不必靠網址錨點捲過去。
// --click 截圖前先點每個符合的元素，例如展開「怎麼做到的」：--click "#calendar-performance button"。
// --css 截圖前把這個檔案的 CSS 插進頁面：做草圖變體不改原始碼（樣式被元件封裝時規則加 !important）。
// --height 改截圖高度（桌機與手機都改），首屏之外想多看一段時用。
// --scale 改解像倍數（桌機預設 1、手機 2），放大檢查對齊用，例如 --scale 3；量對齊見 scripts/ink-bounds.mjs。
// --print 模擬列印媒體，只截一張寬 695px（A4 扣掉 12mm／13mm 邊界）的列印版面；截圖會畫出背景色，紙上預設不印，頁數仍用 npm run print-pdf 確認。
// 用獨立的無頭 Chrome：截圖不受編輯器裡瀏覽器面板的狀態影響（面板隱藏時截圖是舊畫面、requestAnimationFrame 會暫停）。
// 用獨立的暫存設定檔，不碰使用者的瀏覽器；Chrome 路徑可用 CHROME_PATH 指定。
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const USAGE =
  '用法：npm run shots -- <網址> [輸出資料夾] [--selector <CSS 選擇器>] [--click <CSS 選擇器>] [--css <CSS 檔>] [--height <px>] [--scale <倍數>] [--print]';
const args = process.argv.slice(2);
const selector = takeFlag('--selector');
const clickSelector = takeFlag('--click');
const cssFile = takeFlag('--css');
const height = takeFlag('--height');
const scale = takeFlag('--scale');
const print = takeSwitch('--print');
const [url, outDir = 'shots'] = args;
if (!url) {
  console.error(USAGE);
  process.exit(1);
}

// 取出旗標與它的值，剩下的 args 是位置參數。
function takeFlag(flag) {
  const index = args.indexOf(flag);
  if (index === -1) {
    return null;
  }
  const value = args[index + 1];
  if (!value) {
    console.error(USAGE);
    process.exit(1);
  }
  args.splice(index, 2);
  return value;
}

// 取出沒有值的開關旗標。
function takeSwitch(flag) {
  const index = args.indexOf(flag);
  if (index === -1) {
    return false;
  }
  args.splice(index, 1);
  return true;
}

const SCREEN_VIEWPORTS = [
  { name: 'desktop', width: 1280, height: 900, deviceScaleFactor: 1, mobile: false },
  { name: 'mobile', width: 375, height: 812, deviceScaleFactor: 2, mobile: true },
];
const PRINT_VIEWPORT = {
  name: 'print',
  width: 695,
  height: 900,
  deviceScaleFactor: 1,
  mobile: false,
};
const VIEWPORTS = (print ? [PRINT_VIEWPORT] : SCREEN_VIEWPORTS).map((viewport) => ({
  ...viewport,
  ...(height && { height: Number(height) }),
  ...(scale && { deviceScaleFactor: Number(scale) }),
}));
const injectedCss = cssFile ? readFileSync(cssFile, 'utf8') : '';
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
  if (print) {
    await send('Emulation.setEmulatedMedia', { media: 'print' });
  }
  const loaded = new Promise((done) =>
    socket.addEventListener('message', (event) => {
      if (JSON.parse(event.data).method === 'Page.loadEventFired') done();
    }),
  );
  await send('Page.navigate', { url });
  await loaded;
  await sleep(SETTLE_MS);
  if (injectedCss) {
    await injectCss(send);
  }
  if (clickSelector) {
    await clickAll(send);
  }
  const clip = selector ? await elementClip(send) : undefined;
  const shot = await send('Page.captureScreenshot', {
    format: 'png',
    ...(clip && { clip, captureBeyondViewport: true }),
  });
  writeFileSync(file, Buffer.from(shot.result.data, 'base64'));
  socket.close();
  console.error(`${name} ok`);
}

// 插進一個 <style>，等版面重排完。
async function injectCss(send) {
  const expression = `document.head.append(Object.assign(document.createElement('style'), { textContent: ${JSON.stringify(injectedCss)} }))`;
  await send('Runtime.evaluate', { expression });
  await sleep(300);
}

// 點每個符合的元素，再等展開或切換的畫面畫完。
async function clickAll(send) {
  const expression = `document.querySelectorAll(${JSON.stringify(clickSelector)}).forEach((element) => element.click())`;
  await send('Runtime.evaluate', { expression });
  await sleep(500);
}

// 元素在整頁座標中的位置；頁面停在頂端，固定的頂欄不會疊在元素上。
async function elementClip(send) {
  const expression = `(() => {
    const element = document.querySelector(${JSON.stringify(selector)});
    if (!element) return null;
    const rect = element.getBoundingClientRect();
    return { x: rect.left + scrollX, y: rect.top + scrollY, width: rect.width, height: rect.height, scale: 1 };
  })()`;
  const { result } = await send('Runtime.evaluate', { expression, returnByValue: true });
  if (!result.result.value) {
    throw new Error(`找不到元素：${selector}`);
  }
  return result.result.value;
}
