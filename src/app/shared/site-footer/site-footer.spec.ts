import { fakeSiteContent } from '../../../testing/fake-site-content';
import { openRoute } from '../../../testing/open-route';

// 履歷和三篇案例研究的最底都有同一行版權小字，放在主要內容之後。
describe('全站頁尾', () => {
  for (const url of [
    '/',
    '/case-studies/calendar-performance',
    '/case-studies/release-pipeline',
    '/case-studies/agent-workflow',
  ]) {
    it(`${url} 最底是版權年份與中英文名`, async () => {
      const page = await openRoute(url, fakeSiteContent());

      const footer = page.querySelector('app-site-footer footer');
      expect(footer?.textContent?.trim()).toBe('© 2026 王小明 Ming Wang');
      expect(footer?.closest('main')).toBeNull();
    });
  }
});
