import { Experience } from '../../content/content.model';
import { fakeSiteContent } from '../../../testing/fake-site-content';
import { openRoute } from '../../../testing/open-route';

function experienceArticles(page: HTMLElement): HTMLElement[] {
  return Array.from(page.querySelectorAll<HTMLElement>('section[aria-label="工作經歷"] article'));
}

function textsOf(root: ParentNode, selector: string): string[] {
  return Array.from(root.querySelectorAll(selector), (element) => element.textContent?.trim() ?? '');
}

describe('主頁路由：工作經歷', () => {
  it('顯示公司、職稱與期間，未結束的期間顯示「至今」', async () => {
    const page = await openRoute('/', fakeSiteContent());

    const [experience] = experienceArticles(page);
    expect(experience.querySelector('h2')?.textContent?.trim()).toBe('測試科技');
    expect(experience.textContent).toContain('測試用職稱');
    expect(experience.textContent).toContain('2024-03 — 至今');
  });

  it('成果列在所屬工作經歷底下，依亮點排序顯示，即使資料順序是打亂的', async () => {
    const page = await openRoute('/', fakeSiteContent());

    const [experience] = experienceArticles(page);
    expect(textsOf(experience, 'h3')).toEqual(['測試成果甲', '測試成果乙', '測試成果丙']);
    expect(experience.textContent).toContain('甲的摘要。');
  });

  it('兩段工作經歷時依期間由新到舊，各自列出自己的成果', async () => {
    const content = fakeSiteContent();
    const earlier: Experience = {
      company: '舊公司',
      title: '舊職稱',
      startMonth: '2021-01',
      endMonth: '2024-02',
      achievements: [{ highlightRank: 9, title: '舊公司的成果', summary: '舊摘要。', period: '2022' }],
    };
    const page = await openRoute('/', { ...content, experiences: [earlier, ...content.experiences] });

    const experiences = experienceArticles(page);
    expect(experiences.map((experience) => experience.querySelector('h2')?.textContent?.trim())).toEqual([
      '測試科技',
      '舊公司',
    ]);
    expect(experiences[1].textContent).toContain('2021-01 — 2024-02');
    expect(textsOf(experiences[1], 'h3')).toEqual(['舊公司的成果']);
    expect(textsOf(experiences[0], 'h3')).not.toContain('舊公司的成果');
  });

  it('演講列在對應成果底下，每筆標示「公司內部」', async () => {
    const page = await openRoute('/', fakeSiteContent());

    const achievements = Array.from(experienceArticles(page)[0].querySelectorAll('h3'), (title) =>
      title.closest('li'),
    );
    const [withTalks, ...others] = achievements;
    const talks = Array.from(withTalks?.querySelectorAll('ul li') ?? []);
    expect(talks).toHaveLength(2);
    expect(talks[0].textContent).toContain('測試演講一');
    expect(talks[0].textContent).toContain('測試用備註');
    expect(talks[0].textContent).toContain('測試月會');
    expect(talks[0].textContent).toContain('2025-02');
    for (const talk of talks) {
      expect(talk.textContent).toContain('公司內部');
    }
    for (const other of others) {
      expect(other?.querySelector('ul')).toBeNull();
    }
  });
});
