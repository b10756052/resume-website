import { fakeSiteContent } from '../../../testing/fake-site-content';
import { openRoute } from '../../../testing/open-route';

function projectCards(page: HTMLElement): HTMLElement[] {
  return Array.from(page.querySelectorAll<HTMLElement>('section[aria-label="作品"] article'));
}

function viewSourceLink(root: HTMLElement): HTMLAnchorElement | null {
  return (
    Array.from(root.querySelectorAll('a')).find((link) => link.textContent?.includes('看原始碼')) ??
    null
  );
}

function viewDemoLink(root: HTMLElement): HTMLAnchorElement | null {
  return (
    Array.from(root.querySelectorAll('a')).find((link) => link.textContent?.includes('Demo')) ??
    null
  );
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

  it('作品填了原始碼網址時，卡片上有在新分頁開啟的「看原始碼」連結', async () => {
    const content = fakeSiteContent();
    const [first, second] = content.projects;
    const page = await openRoute('/', {
      ...content,
      projects: [{ ...first, sourceUrl: 'https://github.com/test-user/test-repo' }, second],
    });

    const [withSource, withoutSource] = projectCards(page);
    const link = viewSourceLink(withSource);
    expect(link?.getAttribute('href')).toBe('https://github.com/test-user/test-repo');
    expect(link?.target).toBe('_blank');
    expect(link?.rel).toBe('noopener noreferrer');
    expect(link?.getAttribute('aria-label')).toBe('看原始碼（在新分頁開啟）');
    expect(viewSourceLink(withoutSource)).toBeNull();
  });

  it('作品都沒填原始碼網址時，主頁沒有「看原始碼」連結，也沒有佔位文字', async () => {
    const page = await openRoute('/', fakeSiteContent());

    expect(page.textContent).not.toContain('看原始碼');
  });

  it('作品填了實際效果網址時，卡片上有在新分頁開啟的「Demo」連結', async () => {
    const content = fakeSiteContent();
    const [first, second] = content.projects;
    const page = await openRoute('/', {
      ...content,
      projects: [{ ...first, demoUrl: 'https://example.com/demo' }, second],
    });

    const [withDemo, withoutDemo] = projectCards(page);
    const link = viewDemoLink(withDemo);
    expect(link?.getAttribute('href')).toBe('https://example.com/demo');
    expect(link?.target).toBe('_blank');
    expect(link?.rel).toBe('noopener noreferrer');
    expect(link?.getAttribute('aria-label')).toBe('Demo（在新分頁開啟）');
    expect(viewDemoLink(withoutDemo)).toBeNull();
  });

  it('作品都沒填實際效果網址時，作品卡上沒有「Demo」連結', async () => {
    const page = await openRoute('/', fakeSiteContent());

    expect(projectCards(page).every((card) => viewDemoLink(card) === null)).toBe(true);
  });

  it('沒有作品時不出現空卡片，也不留空的作品區塊', async () => {
    const page = await openRoute('/', { ...fakeSiteContent(), projects: [] });

    expect(page.querySelector('section[aria-label="作品"]')).toBeNull();
  });
});
