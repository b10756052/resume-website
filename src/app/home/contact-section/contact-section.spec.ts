import { fakeSiteContent } from '../../../testing/fake-site-content';
import { openRoute } from '../../../testing/open-route';
import { sectionByLabel } from '../../../testing/page-queries';

describe('主頁路由：聯絡', () => {
  it('小標是歡迎來信，Email 是 mailto 連結，GitHub 在新分頁開個人頁，不放 LinkedIn', async () => {
    const contact = sectionByLabel(await openRoute('/', fakeSiteContent()), '聯絡');

    expect(contact.querySelector('h2')?.textContent?.trim()).toBe('歡迎來信');
    const links = Array.from(contact.querySelectorAll('a'), (link) => ({
      href: link.getAttribute('href'),
      name: link.getAttribute('aria-label') ?? link.textContent?.trim(),
      target: link.getAttribute('target'),
    }));
    expect(links).toEqual([
      { href: 'mailto:ming@example.com', name: 'ming@example.com', target: null },
      { href: 'https://github.com/ming-wang', name: 'GitHub（在新分頁開啟）', target: '_blank' },
    ]);
    expect(contact.textContent).not.toMatch(/linkedin/i);
  });
});
