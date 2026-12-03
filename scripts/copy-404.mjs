// npm run build 之後自動執行（postbuild）：GitHub Pages 遇到不存在的網址會回傳根目錄的 404.html，
// Angular 只會產生 404/index.html（app.routes.ts 的 /404 路由），這裡複製一份到根目錄。
import { copyFileSync } from 'node:fs';

const browser = 'dist/resume-website/browser';
copyFileSync(`${browser}/404/index.html`, `${browser}/404.html`);
