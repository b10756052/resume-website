import { fakeSiteContent } from '../../../testing/fake-site-content';
import { openRoute } from '../../../testing/open-route';
import { sectionByLabel } from '../../../testing/page-queries';

describe('主頁路由：聯絡', () => {
  it('Email 是 mailto 連結，GitHub 連到個人頁，不放 LinkedIn', async () => {
    const contact = sectionByLabel(await openRoute('/', fakeSiteContent()), '聯絡');

    const links = Array.from(contact.querySelectorAll('a'), (link) => ({
      href: link.getAttribute('href'),
      text: link.textContent?.trim(),
    }));
    expect(links).toEqual([
      { href: 'mailto:ming@example.com', text: 'ming@example.com' },
      { href: 'https://github.com/ming-wang', text: 'github.com/ming-wang' },
    ]);
    expect(contact.textContent).not.toMatch(/linkedin/i);
  });
});
