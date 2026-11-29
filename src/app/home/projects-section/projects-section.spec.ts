import { fakeSiteContent } from '../../../testing/fake-site-content';
import { openRoute } from '../../../testing/open-route';

function projectCards(page: HTMLElement): HTMLElement[] {
  return Array.from(page.querySelectorAll<HTMLElement>('section[aria-label="作品"] article'));
}

describe('主頁路由：作品', () => {
  it('依資料順序列出每個作品的標題與說明，數量和資料一致', async () => {
    const page = await openRoute('/', fakeSiteContent());

    const cards = projectCards(page);
    expect(cards.map((card) => card.querySelector('h3')?.textContent?.trim())).toEqual([
      '測試作品一',
      '測試作品二',
    ]);
    expect(cards[0].textContent).toContain('作品一的說明。');
    expect(cards[1].textContent).toContain('作品二的說明。');
  });

  it('移除一個作品只要改資料，畫面上就少一張卡', async () => {
    const content = fakeSiteContent();
    const page = await openRoute('/', { ...content, projects: content.projects.slice(0, 1) });

    expect(projectCards(page).map((card) => card.querySelector('h3')?.textContent?.trim())).toEqual(
      ['測試作品一'],
    );
  });

  it('沒有作品時不出現空卡片，也不留空的作品區塊', async () => {
    const page = await openRoute('/', { ...fakeSiteContent(), projects: [] });

    expect(page.querySelector('section[aria-label="作品"]')).toBeNull();
  });
});
