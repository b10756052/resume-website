import { fakeSiteContent } from '../../../testing/fake-site-content';
import { openRoute } from '../../../testing/open-route';

function skillTiers(page: HTMLElement): HTMLElement[] {
  return Array.from(page.querySelectorAll<HTMLElement>('section[aria-label="技能"] li:has(> h3)'));
}

function textsOf(root: ParentNode, selector: string): string[] {
  return Array.from(
    root.querySelectorAll(selector),
    (element) => element.textContent?.trim() ?? '',
  );
}

describe('主頁路由：技能', () => {
  it('四層依固定順序呈現：主力 → 熟悉 → DevOps 與工具 → 延伸中，即使資料順序相反', async () => {
    const page = await openRoute('/', fakeSiteContent());

    expect(skillTiers(page).map((tier) => tier.querySelector('h3')?.textContent?.trim())).toEqual([
      '主力',
      '熟悉',
      'DevOps 與工具',
      '延伸中',
    ]);
  });

  it('每一層列出自己的技能', async () => {
    const page = await openRoute('/', fakeSiteContent());

    const [core, familiar, devOps, growing] = skillTiers(page);
    expect(textsOf(core, 'ul li')).toEqual(['測試主力甲', '測試主力乙']);
    expect(textsOf(familiar, 'ul li')).toEqual(['測試熟悉技能']);
    expect(textsOf(devOps, 'ul li')).toEqual(['測試工具甲', '測試工具乙']);
    expect(textsOf(growing, 'ul li')).toEqual(['測試延伸技能']);
  });
});
