import { fakeSiteContent } from '../../../testing/fake-site-content';
import { openRoute } from '../../../testing/open-route';
import { sectionByLabel } from '../../../testing/page-queries';

describe('主頁路由：證照與學歷', () => {
  it('證照顯示名稱、測驗代號與取得、到期月份', async () => {
    const section = sectionByLabel(await openRoute('/', fakeSiteContent()), '證照與學歷');

    expect(section.textContent).toContain('測試雲端認證');
    expect(section.textContent).toContain('TS-900');
    expect(section.textContent).toContain('2024-05 取得');
    expect(section.textContent).toContain('2026-05 到期');
  });

  it('證照的驗證連結是外部連結，在新分頁開啟並帶 noopener、noreferrer', async () => {
    const section = sectionByLabel(await openRoute('/', fakeSiteContent()), '證照與學歷');

    const link = section.querySelector<HTMLAnchorElement>(
      'a[href="https://example.com/verify/123"]',
    );
    expect(link?.textContent).toContain('線上驗證');
    expect(link?.target).toBe('_blank');
    expect(link?.getAttribute('aria-label')).toBe('線上驗證（在新分頁開啟）');
    expect(link?.rel.split(' ')).toEqual(expect.arrayContaining(['noopener', 'noreferrer']));
  });

  it('學歷顯示學校、系所與年份', async () => {
    const section = sectionByLabel(await openRoute('/', fakeSiteContent()), '證照與學歷');

    expect(section.textContent).toContain('測試大學');
    expect(section.textContent).toContain('測試學系');
    expect(section.textContent).toContain('2016–2020');
  });
});
