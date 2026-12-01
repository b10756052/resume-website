// 量截圖裡一塊範圍的墨色上下緣，檢查頂端對齊與間距用（2026-12-02 ticket 20 retro）。
// 用法：npm run ink -- <截圖.png> <x0> <x1> [y0] [y1]
// 在 x0～x1 欄、y0～y1 列內找墨色像素（RGB 都低於 90：印刷墨、照片的暗部；芥末螢光筆與米色不算），
// 印出第一列與最後一列的 y。座標是截圖像素：手機截圖是 2 倍，換回 CSS px 要除以 2。
// 為什麼不用 canvas measureText 估：中文粗宋體的墨跡高度估出來差約 10px，做出了「說對齊其實沒對齊」的草圖。
// 只讀 shots 產生的 PNG（8 位元 RGB／RGBA、不交錯），不需要額外套件。
import { readFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';

const USAGE = '用法：npm run ink -- <截圖.png> <x0> <x1> [y0] [y1]';
const [file, x0, x1, y0 = '0', y1 = 'Infinity'] = process.argv.slice(2);
if (!file || x0 === undefined || x1 === undefined) {
  console.error(USAGE);
  process.exit(1);
}

/** RGB 三個通道都低於這個值才算墨色。 */
const INK_MAX = 90;

const image = decodePng(readFileSync(file));
const bounds = inkRows(image, {
  x0: Number(x0),
  x1: Math.min(Number(x1), image.width),
  y0: Number(y0),
  y1: Math.min(Number(y1), image.height),
});
console.log(JSON.stringify({ width: image.width, height: image.height, ...bounds }));

// 範圍內第一列與最後一列有墨色的 y；整塊沒有墨色時是 null。
function inkRows({ width, channels, pixels }, { x0, x1, y0, y1 }) {
  let top = null;
  let bottom = null;
  for (let y = y0; y < y1; y++) {
    for (let x = x0; x < x1; x++) {
      const offset = (y * width + x) * channels;
      if (
        pixels[offset] < INK_MAX &&
        pixels[offset + 1] < INK_MAX &&
        pixels[offset + 2] < INK_MAX
      ) {
        top ??= y;
        bottom = y;
        break;
      }
    }
  }
  return { top, bottom };
}

// 把 PNG 解成逐像素的位元組：讀 IHDR 與 IDAT，解壓後逐列還原 filter。
function decodePng(buffer) {
  let width = 0;
  let height = 0;
  let channels = 0;
  const chunks = [];
  for (let position = 8; position < buffer.length;) {
    const length = buffer.readUInt32BE(position);
    const type = buffer.toString('ascii', position + 4, position + 8);
    const data = buffer.subarray(position + 8, position + 8 + length);
    if (type === 'IHDR') {
      width = data.readUInt32BE(0);
      height = data.readUInt32BE(4);
      // 色彩類型 6 是 RGBA，2 是 RGB。
      channels = data[9] === 6 ? 4 : 3;
    } else if (type === 'IDAT') {
      chunks.push(data);
    }
    position += 12 + length;
  }
  const raw = inflateSync(Buffer.concat(chunks));
  const stride = width * channels;
  const pixels = Buffer.alloc(height * stride);
  for (let y = 0; y < height; y++) {
    const filter = raw[y * (stride + 1)];
    const line = raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1));
    for (let i = 0; i < stride; i++) {
      const left = i >= channels ? pixels[y * stride + i - channels] : 0;
      const up = y > 0 ? pixels[(y - 1) * stride + i] : 0;
      const upLeft = i >= channels && y > 0 ? pixels[(y - 1) * stride + i - channels] : 0;
      pixels[y * stride + i] = (line[i] + predict(filter, left, up, upLeft)) & 255;
    }
  }
  return { width, height, channels, pixels };
}

// PNG 的五種逐列 filter：0 無、1 左、2 上、3 平均、4 Paeth。
function predict(filter, left, up, upLeft) {
  switch (filter) {
    case 1:
      return left;
    case 2:
      return up;
    case 3:
      return (left + up) >> 1;
    case 4: {
      const estimate = left + up - upLeft;
      const toLeft = Math.abs(estimate - left);
      const toUp = Math.abs(estimate - up);
      const toUpLeft = Math.abs(estimate - upLeft);
      if (toLeft <= toUp && toLeft <= toUpLeft) return left;
      return toUp <= toUpLeft ? up : upLeft;
    }
    default:
      return 0;
  }
}
