import { AchievementKind, SiteContent } from '../../content/content.model';
import { fakeSiteContent, fakeTwoExperienceContent } from '../../../testing/fake-site-content';
import { openRoute, settle } from '../../../testing/open-route';
import {
  achievementCard,
  experienceArticles,
  rowButton,
  textsOf,
} from '../../../testing/page-queries';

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
    const page = await openRoute('/', fakeTwoExperienceContent());

    const experiences = experienceArticles(page);
    expect(
      experiences.map((experience) => experience.querySelector('h2')?.textContent?.trim()),
    ).toEqual(['測試科技', '舊公司']);
    expect(experiences[1].textContent).toContain('2021-01 — 2024-02');
    expect(textsOf(experiences[1], 'h3')).toEqual(['舊公司成果一', '舊公司成果二']);
    expect(textsOf(experiences[0], 'h3')).toEqual(['測試成果甲', '測試成果乙', '測試成果丙']);
  });

  it('每項成果以資料裡的 id 當錨點，不受亮點排序影響', async () => {
    const page = await openRoute('/', fakeSiteContent());

    expect(page.querySelector('#test-achievement-b h3')?.textContent?.trim()).toBe('測試成果乙');
    expect(page.querySelector('#test-achievement-c h3')?.textContent?.trim()).toBe('測試成果丙');
  });

  it('演講列在對應成果底下，每筆標示「公司內部」', async () => {
    const page = await openRoute('/', fakeSiteContent());

    const achievements = Array.from(experienceArticles(page)[0].querySelectorAll('h3'), (title) =>
      title.closest('li'),
    );
    const [withTalks, ...others] = achievements;
    const talks = Array.from(withTalks?.querySelectorAll('ul li') ?? []);
    expect(talks).toHaveLength(2);
    // 精確比對：括號要緊接在標題後面，中間不能有空白。
    expect(talks[0].querySelector('span')?.textContent).toBe('測試演講一（測試用備註）');
    expect(talks[1].querySelector('span')?.textContent).toBe('測試演講二');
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
  function evidenceButton(card: HTMLElement): HTMLButtonElement | null {
    return rowButton(card, '證據');
  }

  // 假內容裡只有「測試成果乙」帶數字，證據面板就是它的。
  function evidencePanel(page: HTMLElement): HTMLElement {
    const button = evidenceButton(achievementCard(page, '測試成果乙'));
    const panel = page.querySelector<HTMLElement>(`#${button?.getAttribute('aria-controls')}`);
    if (!panel) {
      throw new Error('找不到證據面板');
    }
    return panel;
  }

  function withTeamSplit(content: SiteContent, teamSplit: string): SiteContent {
    const [experience] = content.experiences;
    return {
      ...content,
      experiences: [
        {
          ...experience,
          achievements: experience.achievements.map((achievement) =>
            achievement.kind === AchievementKind.Metric
              ? { ...achievement, evidence: { ...achievement.evidence, teamSplit } }
              : achievement,
          ),
        },
      ],
    };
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

  it('證據預設收合，點擊後展開顯示條件與量測方式，再點一次收合', async () => {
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

    button?.click();
    await settle();
    expect(button?.getAttribute('aria-expanded')).toBe('false');
    expect(panel?.hidden).toBe(true);
  });

  it('證據沒有團隊分工時只有條件與量測方式兩列', async () => {
    const page = await openRoute('/', fakeSiteContent());

    expect(textsOf(evidencePanel(page), 'dt')).toEqual(['條件', '量測方式']);
    expect(page.textContent).not.toContain('團隊分工');
  });

  it('證據有團隊分工時多一列「團隊分工」', async () => {
    const page = await openRoute('/', withTeamSplit(fakeSiteContent(), '測試用團隊分工'));

    const panel = evidencePanel(page);
    expect(textsOf(panel, 'dt')).toEqual(['條件', '量測方式', '團隊分工']);
    expect(panel.textContent).toContain('測試用團隊分工');
  });

  // 紙上沒有展開按鈕：證據以精簡段印出，所以收合時也要在 DOM 裡。
  it('即使收合，DOM 裡也有列印用的證據精簡段（條件、量測方式）', async () => {
    const page = await openRoute('/', fakeSiteContent());

    const card = achievementCard(page, '測試成果乙');
    expect(evidenceButton(card)?.getAttribute('aria-expanded')).toBe('false');
    expect(textsOf(card, '.print-only')).toContain(
      '證據｜條件：測試用條件：1,000 筆資料；量測方式：測試用量測方式',
    );
  });

  it('有團隊分工時，列印用的證據精簡段再加上團隊分工', async () => {
    const page = await openRoute('/', withTeamSplit(fakeSiteContent(), '測試用團隊分工'));

    expect(textsOf(achievementCard(page, '測試成果乙'), '.print-only')).toContain(
      '證據｜條件：測試用條件：1,000 筆資料；量測方式：測試用量測方式；團隊分工：測試用團隊分工',
    );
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

describe('主頁路由：怎麼做到的', () => {
  it('有填「怎麼做到的」的成果（帶數字與定性各一）顯示這列，沒填的不顯示', async () => {
    const page = await openRoute('/', fakeSiteContent());

    expect(rowButton(achievementCard(page, '測試成果乙'), '怎麼做到的')).not.toBeNull();
    expect(rowButton(achievementCard(page, '測試成果丙'), '怎麼做到的')).not.toBeNull();
    expect(rowButton(achievementCard(page, '測試成果甲'), '怎麼做到的')).toBeNull();
  });

  it('帶數字的成果這列排在證據下面，定性成果只有這一列', async () => {
    const page = await openRoute('/', fakeSiteContent());

    expect(textsOf(achievementCard(page, '測試成果乙'), 'button')).toEqual(['證據', '怎麼做到的']);
    expect(textsOf(achievementCard(page, '測試成果丙'), 'button')).toEqual(['怎麼做到的']);
  });

  it('預設收合，點擊後展開顯示做法文字，aria-expanded 隨之改變，不影響證據列', async () => {
    const page = await openRoute('/', fakeSiteContent());

    const card = achievementCard(page, '測試成果乙');
    const button = rowButton(card, '怎麼做到的');
    const panelId = button?.getAttribute('aria-controls');
    expect(panelId).not.toBe(rowButton(card, '證據')?.getAttribute('aria-controls'));
    const panel = page.querySelector<HTMLElement>(`#${panelId}`);
    expect(panel).not.toBeNull();
    expect(button?.getAttribute('aria-expanded')).toBe('false');
    expect(panel?.hidden).toBe(true);

    button?.click();
    await settle();
    expect(button?.getAttribute('aria-expanded')).toBe('true');
    expect(panel?.hidden).toBe(false);
    expect(panel?.textContent?.trim()).toBe('乙的做法說明。');
    expect(rowButton(card, '證據')?.getAttribute('aria-expanded')).toBe('false');

    button?.click();
    await settle();
    expect(button?.getAttribute('aria-expanded')).toBe('false');
    expect(panel?.hidden).toBe(true);
  });

  // 做法是一整段，適合在網站或面試講；紙上只印證據（2026-12-01 ticket 13 使用者決定）。
  it('列印用的精簡段只有證據，沒有做法', async () => {
    const page = await openRoute('/', fakeSiteContent());

    expect(textsOf(achievementCard(page, '測試成果乙'), '.print-only')).toEqual([
      '證據｜條件：測試用條件：1,000 筆資料；量測方式：測試用量測方式',
    ]);
    expect(textsOf(achievementCard(page, '測試成果丙'), '.print-only')).toEqual([]);
  });

  it('是原生按鈕，鍵盤（Enter、空白鍵）可以操作', async () => {
    const page = await openRoute('/', fakeSiteContent());

    const button = rowButton(achievementCard(page, '測試成果丙'), '怎麼做到的');
    expect(button?.tagName).toBe('BUTTON');
    expect(button?.type).toBe('button');
    expect(button?.disabled).toBe(false);
  });
});

describe('主頁路由：案例研究連結', () => {
  it('有案例研究的成果在展開列最後連到案例研究頁，沒有的成果不出現連結', async () => {
    const page = await openRoute('/', fakeSiteContent());

    const link = achievementCard(page, '測試成果乙').querySelector('a');
    expect(link?.textContent?.trim()).toBe('案例研究：測試瓶頸在哪裡');
    expect(link?.getAttribute('href')).toBe('case-studies/calendar-performance');
    expect(achievementCard(page, '測試成果甲').querySelector('a')).toBeNull();
  });

  it('定性成果也可以連到案例研究頁（例如 Agent 工作流的設計導覽）', async () => {
    const page = await openRoute('/', fakeSiteContent());

    const link = achievementCard(page, '測試成果丙').querySelector('a');
    expect(link?.textContent?.trim()).toBe('案例研究：測試設計導覽');
    expect(link?.getAttribute('href')).toBe('case-studies/agent-workflow');
  });
});
