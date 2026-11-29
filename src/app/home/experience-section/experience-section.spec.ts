import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { AchievementKind, Experience } from '../../content/content.model';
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
      achievements: [
        {
          kind: AchievementKind.Qualitative,
          highlightRank: 9,
          title: '舊公司的成果',
          summary: '舊摘要。',
          period: '2022',
        },
      ],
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

describe('主頁路由：帶數字的成果與證據', () => {
  function achievementCard(page: HTMLElement, title: string): HTMLElement {
    const heading = Array.from(page.querySelectorAll('h3')).find(
      (element) => element.textContent?.trim() === title,
    );
    const card = heading?.closest<HTMLElement>('li');
    if (!card) {
      throw new Error(`找不到成果「${title}」`);
    }
    return card;
  }

  function evidenceButton(card: HTMLElement): HTMLButtonElement | null {
    return (
      Array.from(card.querySelectorAll('button')).find(
        (button) => button.textContent?.trim() === '證據',
      ) ?? null
    );
  }

  // zoneless：點擊後要等變更偵測跑完，畫面才會更新。
  async function settle(): Promise<void> {
    await TestBed.inject(ApplicationRef).whenStable();
  }

  it('帶數字的成果顯示每一組標價籤（優化前 → 優化後與幅度）與證據標籤', async () => {
    const page = await openRoute('/', fakeSiteContent());

    const card = achievementCard(page, '測試成果乙');
    const tags = Array.from(card.querySelectorAll('.price-tag'), (tag) => tag.textContent ?? '');
    expect(tags).toHaveLength(2);
    expect(tags[0]).toContain('測試載入');
    expect(tags[0]).toContain('20 秒');
    expect(tags[0]).toContain('2秒');
    expect(tags[0]).toContain('縮短約 90%');
    expect(tags[1]).toContain('測試互動');
    expect(tags[1]).toContain('90毫秒');
    expect(evidenceButton(card)).not.toBeNull();
  });

  it('定性成果沒有標價籤，也沒有證據標籤', async () => {
    const page = await openRoute('/', fakeSiteContent());

    for (const title of ['測試成果甲', '測試成果丙']) {
      const card = achievementCard(page, title);
      expect(card.querySelector('.price-tag')).toBeNull();
      expect(evidenceButton(card)).toBeNull();
    }
  });

  it('證據預設收合，點擊後展開顯示條件、量測方式與本人負責，再點一次收合', async () => {
    const page = await openRoute('/', fakeSiteContent());

    const button = evidenceButton(achievementCard(page, '測試成果乙'));
    const panel = page.querySelector<HTMLElement>(`#${button?.getAttribute('aria-controls')}`);
    expect(panel).not.toBeNull();
    expect(button?.getAttribute('aria-expanded')).toBe('false');
    expect(panel?.hidden).toBe(true);

    button?.click();
    await settle();
    expect(button?.getAttribute('aria-expanded')).toBe('true');
    expect(panel?.hidden).toBe(false);
    expect(panel?.textContent).toContain('測試用條件：1,000 筆資料');
    expect(panel?.textContent).toContain('測試用量測方式');
    expect(panel?.textContent).toContain('測試用本人負責範圍');

    button?.click();
    await settle();
    expect(button?.getAttribute('aria-expanded')).toBe('false');
    expect(panel?.hidden).toBe(true);
  });

  it('證據標籤是原生按鈕，鍵盤（Enter、空白鍵）可以操作', async () => {
    const page = await openRoute('/', fakeSiteContent());

    const button = evidenceButton(achievementCard(page, '測試成果乙'));
    expect(button?.tagName).toBe('BUTTON');
    expect(button?.type).toBe('button');
    expect(button?.disabled).toBe(false);
  });

  it('帶數字與定性成果混排時，仍依亮點排序', async () => {
    const page = await openRoute('/', fakeSiteContent());

    const titles = textsOf(experienceArticles(page)[0], 'h3');
    expect(titles).toEqual(['測試成果甲', '測試成果乙', '測試成果丙']);
    expect(achievementCard(page, '測試成果乙').querySelector('.price-tag')).not.toBeNull();
  });
});
