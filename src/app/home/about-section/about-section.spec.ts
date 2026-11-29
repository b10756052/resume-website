import { fakeSiteContent } from '../../../testing/fake-site-content';
import { openRoute } from '../../../testing/open-route';

function aboutSection(page: HTMLElement): HTMLElement {
  const section = page.querySelector<HTMLElement>('section[aria-label="關於我"]');
  if (!section) {
    throw new Error('找不到關於我');
  }
  return section;
}

function stages(page: HTMLElement): HTMLElement[] {
  return Array.from(aboutSection(page).querySelectorAll<HTMLElement>('.stage'));
}

describe('主頁路由：關於我的成長歷程', () => {
  it('依階段順序呈現年份、標題與敘事', async () => {
    const page = await openRoute('/', fakeSiteContent());

    const [first, second] = stages(page);
    expect(stages(page)).toHaveLength(2);
    expect(first.querySelector('h3')?.textContent?.trim()).toBe('測試階段一');
    expect(first.textContent).toContain('2019–20');
    expect(first.textContent).toContain('階段一的敘事。');
    expect(second.querySelector('h3')?.textContent?.trim()).toBe('測試階段二');
    expect(second.textContent).toContain('2024');
    expect(second.textContent).toContain('階段二的敘事。');
  });

  it('每個里程碑列在所屬階段底下，同時顯示 commit 標籤、白話摘要與日期', async () => {
    const page = await openRoute('/', fakeSiteContent());

    const milestones = stages(page).map((stage) =>
      Array.from(stage.querySelectorAll('li'), (milestone) => ({
        label: milestone.querySelector('code')?.textContent?.trim(),
        text: milestone.textContent ?? '',
      })),
    );
    expect(milestones.map((stage) => stage.map((milestone) => milestone.label))).toEqual([
      ['feat(test)'],
      ['perf(test)', 'docs(test)'],
    ]);
    expect(milestones[0][0].text).toContain('階段一的定性里程碑');
    expect(milestones[0][0].text).toContain('2019');
    expect(milestones[1][0].text).toContain('測試載入 20 秒 → 2 秒');
    expect(milestones[1][0].text).toContain('2024-09');
    expect(milestones[1][1].text).toContain('階段二的定性里程碑');
    expect(milestones[1][1].text).toContain('2024-11');
  });

  it('帶數字的里程碑連到對應成果的錨點，定性里程碑不是連結', async () => {
    const page = await openRoute('/', fakeSiteContent());

    const links = Array.from(aboutSection(page).querySelectorAll<HTMLAnchorElement>('.stage a'));
    expect(links.map((link) => link.textContent?.trim())).toEqual(['測試載入 20 秒 → 2 秒']);
    const target = page.querySelector(links[0].getAttribute('href') ?? '');
    expect(links[0].getAttribute('href')).toBe('#test-achievement-b');
    expect(target?.querySelector('h3')?.textContent?.trim()).toBe('測試成果乙');
  });
});

describe('主頁路由：關於我的工作方式與結尾', () => {
  it('工作方式依資料順序列出標題與一句說明，結尾接在最後', async () => {
    const page = await openRoute('/', fakeSiteContent());

    const principles = Array.from(
      aboutSection(page).querySelectorAll('.principles > li'),
      (principle) => ({
        title: principle.querySelector('.sticker')?.textContent?.trim(),
        detail: principle.querySelector('p')?.textContent?.trim(),
      }),
    );
    expect(principles).toEqual([
      { title: '測試原則一', detail: '原則一的說明。' },
      { title: '測試原則二', detail: '原則二的說明。' },
    ]);
    const paragraphs = aboutSection(page).querySelectorAll('p');
    expect(paragraphs[paragraphs.length - 1].textContent?.trim()).toBe('這是測試用的結尾。');
  });
});
