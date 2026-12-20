import { fakeSiteContent } from '../../../testing/fake-site-content';
import { openRoute, settle } from '../../../testing/open-route';

// 手機的「目錄」按鈕：用按鈕上的 aria-controls 找它展開的目錄。
function menuButton(page: HTMLElement): HTMLButtonElement {
  const button = page.querySelector<HTMLButtonElement>('header button[aria-controls]');
  if (!button) {
    throw new Error('找不到目錄按鈕');
  }
  return button;
}

// jsdom 的視窗固定 1024px 寬，按鈕會套到桌機的 display: none 而無法聚焦；
// 驗證焦點的測試用這段樣式模擬手機寬度，讓按鈕可見。回傳移除樣式的函式。
function showMenuButtonLikeMobile(): () => void {
  const style = document.createElement('style');
  style.textContent = 'header button[aria-controls] { display: inline-flex !important; }';
  document.head.append(style);
  return () => style.remove();
}

// 桌機的一排連結和手機的目錄是同一份清單，都從按鈕指向的導覽取。
function navLinks(page: HTMLElement): HTMLAnchorElement[] {
  const nav = page.querySelector(`header nav#${menuButton(page).getAttribute('aria-controls')}`);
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

  it('導覽（手機為目錄）依區塊順序列出六個連結，每個都跳到同名的區塊', async () => {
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

  it('頂欄左邊是姓名，連回履歷', async () => {
    const page = await openRoute('/', fakeSiteContent());

    expect(page.querySelector('header a.me')?.getAttribute('href')).toBe('/');
  });

  it('沒有作品時，導覽與目錄都不列作品連結', async () => {
    const page = await openRoute('/', { ...fakeSiteContent(), projects: [] });

    expect(navLinks(page).map((link) => link.textContent?.trim())).not.toContain('作品');
  });

  describe('手機目錄', () => {
    // 按鈕只有圖示，名稱放在 aria-label；畫面上不出現文字。
    it('按鈕預設收合、名稱是「目錄」，點了展開並改成「關閉目錄」，再點收合', async () => {
      const page = await openRoute('/', fakeSiteContent());
      const button = menuButton(page);
      expect(button.getAttribute('aria-expanded')).toBe('false');
      expect(button.getAttribute('aria-label')).toBe('目錄');
      expect(button.textContent?.trim()).toBe('');

      button.click();
      await settle();
      expect(button.getAttribute('aria-expanded')).toBe('true');
      expect(button.getAttribute('aria-label')).toBe('關閉目錄');

      button.click();
      await settle();
      expect(button.getAttribute('aria-expanded')).toBe('false');
      expect(button.getAttribute('aria-label')).toBe('目錄');
    });

    it('點目錄裡的連結後收合', async () => {
      const page = await openRoute('/', fakeSiteContent());
      const button = menuButton(page);
      button.click();
      await settle();

      navLinks(page)[2].click();
      await settle();

      expect(button.getAttribute('aria-expanded')).toBe('false');
    });

    it('按 Esc 收合，焦點回到按鈕', async () => {
      const restoreViewport = showMenuButtonLikeMobile();
      onTestFinished(restoreViewport);
      const page = await openRoute('/', fakeSiteContent());
      const button = menuButton(page);
      button.click();
      await settle();
      navLinks(page)[0].focus();

      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      await settle();

      expect(button.getAttribute('aria-expanded')).toBe('false');
      expect(document.activeElement).toBe(button);
    });

    it('點目錄以外的地方收合', async () => {
      const page = await openRoute('/', fakeSiteContent());
      const button = menuButton(page);
      button.click();
      await settle();

      page.querySelector<HTMLElement>('main')?.click();
      await settle();
      expect(button.getAttribute('aria-expanded')).toBe('false');

      // 頂欄上的姓名也在目錄以外。
      button.click();
      await settle();
      const name = Array.from(page.querySelectorAll<HTMLElement>('header *')).find(
        (element) => element.textContent?.trim() === '王小明 Ming Wang',
      );
      name?.click();
      await settle();
      expect(button.getAttribute('aria-expanded')).toBe('false');
    });
  });
});
