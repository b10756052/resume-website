import { fakeSiteContent } from '../../../testing/fake-site-content';
import { openRoute } from '../../../testing/open-route';

function navLinks(page: HTMLElement): HTMLAnchorElement[] {
  const nav = page.querySelector('header nav');
  if (!nav) {
    throw new Error('找不到頂欄導覽');
  }
  return Array.from(nav.querySelectorAll('a'));
}

describe('主頁路由：頂欄', () => {
  it('左側顯示姓名', async () => {
    const page = await openRoute('/', fakeSiteContent());

    expect(page.querySelector('header')?.textContent).toContain('王小明 Ming Wang');
  });

  it('導覽依區塊順序列出六個連結，每個都跳到同名的區塊', async () => {
    const page = await openRoute('/', fakeSiteContent());

    const links = navLinks(page);
    expect(links.map((link) => link.textContent?.trim())).toEqual([
      '工作經歷',
      '作品',
      '技能',
      '證照與學歷',
      '關於我',
      '聯絡',
    ]);
    for (const link of links) {
      const target = page.querySelector(`section${link.getAttribute('href')}`);
      expect(target?.getAttribute('aria-label')).toBe(link.textContent?.trim());
    }
  });

  it('沒有作品時，導覽不列作品連結', async () => {
    const page = await openRoute('/', { ...fakeSiteContent(), projects: [] });

    expect(navLinks(page).map((link) => link.textContent?.trim())).not.toContain('作品');
  });
});
