import { fakeSiteContent, fakeTwoExperienceContent } from '../../testing/fake-site-content';
import { openRoute } from '../../testing/open-route';
import { sectionByLabel } from '../../testing/page-queries';

// 路由層級渲染測試的範本：用 fakeSiteContent() 準備假內容、用 openRoute() 開啟路由，
// 再只檢查使用者看得到的畫面；點擊等互動後先 await settle()。後續區塊的測試照這個寫法。
describe('主頁路由：抬頭', () => {
  it('顯示假內容的姓名、職稱與定位', async () => {
    const page = await openRoute('/', fakeSiteContent());

    expect(page.querySelector('h1')?.textContent?.trim()).toBe('王小明 Ming Wang');
    expect(page.textContent).toContain('測試用前端工程師');
    expect(page.textContent).toContain('這是一句測試用的定位，');
  });

  // 年資不寫死：從最早一段工作經歷的開始月份算到今天，滿 12 個月才算一年。
  describe('定位句帶入年資', () => {
    afterEach(() => {
      vi.useRealTimers();
    });

    it.each([
      ['2027-02-28', '這是一句測試用的定位，2 年經驗。'],
      ['2027-03-01', '這是一句測試用的定位，3 年經驗。'],
    ])('假內容從 2024-03 開始，%s 時顯示「%s」', async (today, expected) => {
      vi.useFakeTimers({ toFake: ['Date'] });
      vi.setSystemTime(new Date(`${today}T12:00:00`));

      const page = await openRoute('/', fakeSiteContent());

      expect(sectionByLabel(page, '抬頭').querySelector('.pos')?.textContent?.trim()).toBe(
        expected,
      );
    });

    it('有兩段工作經歷時，從較早那段的開始月份算起', async () => {
      vi.useFakeTimers({ toFake: ['Date'] });
      vi.setSystemTime(new Date('2027-03-01T12:00:00'));

      const page = await openRoute('/', fakeTwoExperienceContent());

      expect(sectionByLabel(page, '抬頭').textContent).toContain(
        '這是一句測試用的定位，6 年經驗。',
      );
    });
  });

  it('Email 是 mailto 連結，GitHub 連到個人頁', async () => {
    const page = await openRoute('/', fakeSiteContent());

    const email = page.querySelector<HTMLAnchorElement>('a[href^="mailto:"]');
    expect(email?.getAttribute('href')).toBe('mailto:ming@example.com');
    // 畫面上桌機顯示完整地址、手機顯示「Email」；讀屏念完整地址；紙上印完整地址。
    expect(email?.querySelector('.screen-label .full')?.textContent?.trim()).toBe(
      'ming@example.com',
    );
    expect(email?.querySelector('.screen-label .short')?.textContent?.trim()).toBe('Email');
    expect(email?.getAttribute('aria-label')).toBe('Email ming@example.com');
    expect(email?.querySelector('.print-only')?.textContent?.trim()).toBe('ming@example.com');

    const github = page.querySelector<HTMLAnchorElement>('a[href*="github.com"]');
    expect(github?.getAttribute('href')).toBe('https://github.com/ming-wang');
    // 畫面上桌機顯示短的帳號網址、手機顯示「GitHub」；完整網址只印在紙上（見「只供列印的完整網址」）。
    expect(github?.querySelector('.screen-label .full')?.textContent?.trim()).toBe(
      'github.com/ming-wang',
    );
    expect(github?.querySelector('.screen-label .short')?.textContent?.trim()).toBe('GitHub');
    expect(github?.getAttribute('aria-label')).toBe('GitHub github.com/ming-wang');
  });

  it('有個人照時顯示圖片與替代文字', async () => {
    const content = fakeSiteContent();
    const page = await openRoute('/', {
      ...content,
      profile: { ...content.profile, portrait: { src: 'portrait.jpg', alt: '王小明的大頭照' } },
    });

    const portrait = page.querySelector('img');
    expect(portrait?.getAttribute('src')).toBe('portrait.jpg');
    expect(portrait?.getAttribute('alt')).toBe('王小明的大頭照');
  });

  it('沒有個人照時不出現照片元素', async () => {
    const page = await openRoute('/', fakeSiteContent());

    expect(page.querySelector('img, [role="img"]')).toBeNull();
  });

  // 網站網址只給列印版：讓拿到 PDF 的人回到網站看案例研究，畫面上不需要再顯示一次。
  it('設定網站網址時，抬頭有一個只供列印的網址連結', async () => {
    const content = fakeSiteContent();
    const page = await openRoute('/', {
      ...content,
      profile: { ...content.profile, siteUrl: 'https://ming.example.com/' },
    });

    const link = sectionByLabel(page, '抬頭').querySelector('li.print-only a');
    expect(link?.getAttribute('href')).toBe('https://ming.example.com/');
    expect(link?.textContent?.trim()).toBe('https://ming.example.com/');
  });

  // 紙上點不了連結，GitHub 印完整網址才打得出來；畫面上是短的帳號網址或「GitHub」按鈕。
  it('抬頭的 GitHub 連結有一段只供列印的完整網址', async () => {
    const page = await openRoute('/', fakeSiteContent());

    const github = sectionByLabel(page, '抬頭').querySelector(
      'a[href="https://github.com/ming-wang"]',
    );
    expect(github?.querySelector('.print-only')?.textContent?.trim()).toBe(
      'https://github.com/ming-wang',
    );
  });

  it('未設定網站網址時，抬頭沒有只供列印的網址', async () => {
    const page = await openRoute('/', fakeSiteContent());

    expect(sectionByLabel(page, '抬頭').querySelector('li.print-only')).toBeNull();
  });
});

describe('主頁路由：區塊順序', () => {
  it('依序是抬頭 → 工作經歷 → 作品 → 技能 → 證照與學歷 → 關於我 → 聯絡', async () => {
    const page = await openRoute('/', fakeSiteContent());

    const sections = Array.from(page.querySelectorAll('section[aria-label]'), (section) =>
      section.getAttribute('aria-label'),
    );
    expect(sections).toEqual(['抬頭', '工作經歷', '作品', '技能', '證照與學歷', '關於我', '聯絡']);
  });
});
