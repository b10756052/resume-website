import { fakeSiteContent } from '../../../testing/fake-site-content';
import { openRoute } from '../../../testing/open-route';

function contactSection(page: HTMLElement): HTMLElement {
  const section = page.querySelector<HTMLElement>('section[aria-label="聯絡"]');
  if (!section) {
    throw new Error('找不到聯絡');
  }
  return section;
}

describe('主頁路由：聯絡', () => {
  it('Email 是 mailto 連結，GitHub 連到個人頁，不放 LinkedIn', async () => {
    const contact = contactSection(await openRoute('/', fakeSiteContent()));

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
