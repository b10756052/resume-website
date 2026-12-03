import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { fakeSiteContent } from '../../testing/fake-site-content';
import { openRoute } from '../../testing/open-route';

// 分享出去的網址打錯或過期時，讀者看到的是網站自己的頁面，一鍵回到履歷，不會掉到 GitHub Pages 的預設頁。
describe('找不到頁面的路由', () => {
  const MISSING_URL = '/no-such-page';

  it('說明找不到這一頁，並有回到主頁的連結', async () => {
    const page = await openRoute(MISSING_URL, fakeSiteContent());

    expect(page.querySelector('h1')?.textContent?.trim()).toBe('找不到這一頁');
    const backLinks = Array.from(page.querySelectorAll('a')).filter(
      (link) => link.textContent?.trim() === '回到履歷',
    );
    expect(backLinks.length).toBeGreaterThan(0);
    expect(backLinks.every((link) => link.getAttribute('href') === './')).toBe(true);
  });

  it('分頁標題是找不到這一頁加上姓名', async () => {
    await openRoute(MISSING_URL, fakeSiteContent());

    expect(TestBed.inject(Title).getTitle()).toBe('找不到這一頁｜王小明 Ming Wang');
  });
});
