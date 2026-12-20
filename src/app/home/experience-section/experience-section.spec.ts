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

  // 讓讀者知道公司做什麼產品；沒填的工作經歷不顯示這行。
  it('有填產品時，公司與職稱底下顯示產品；沒填的工作經歷不顯示', async () => {
    const page = await openRoute('/', fakeTwoExperienceContent());

    const [current, earlier] = experienceArticles(page);
    expect(current.querySelector('.product')?.textContent?.trim()).toBe('測試用雲端平台（甲、乙）');
    expect(earlier.querySelector('.product')).toBeNull();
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

  // 一張卡講兩種情境時（例如例行發版與 hotfix），換行讓讀者分開讀。
  it('摘要裡的換行分成獨立的段落', async () => {
    const content = fakeSiteContent();
    const [experience] = content.experiences;
    const page = await openRoute('/', {
      ...content,
      experiences: [
        {
          ...experience,
          achievements: experience.achievements.map((achievement) =>
            achievement.title === '測試成果甲'
              ? { ...achievement, summary: '甲的開場。\n情境一：甲一。\n情境二：甲二。' }
              : achievement,
          ),
        },
      ],
    });

    expect(textsOf(achievementCard(page, '測試成果甲'), '.summary')).toEqual([
      '甲的開場。',
      '情境一：甲一。',
      '情境二：甲二。',
    ]);
    expect(textsOf(achievementCard(page, '測試成果乙'), '.summary')).toEqual(['乙的摘要。']);
  });

  // 成果式標題：招募者第一眼讀到的是結果，專案名稱退成上方小字；紙上仍印專案名稱（由樣式切換）。
  it('有成果式標題時，大標寫成果、句尾的結果另外標出，專案名稱變成上方小字', async () => {
    const content = fakeSiteContent();
    const [experience] = content.experiences;
    const page = await openRoute('/', {
      ...content,
      experiences: [
        {
          ...experience,
          achievements: experience.achievements.map((achievement) =>
            achievement.title === '測試成果乙'
              ? { ...achievement, headline: { text: '測試載入從 20 秒變成', emphasis: '2 秒' } }
              : achievement,
          ),
        },
      ],
    });

    const [article] = experienceArticles(page);
    const headline = article.querySelector('h3.headline');
    expect(headline?.textContent?.replace(/\s+/g, ' ').trim()).toBe('測試載入從 20 秒變成 2 秒');
    expect(headline?.querySelector('.emphasis')?.textContent?.trim()).toBe('2 秒');
    expect(headline?.closest('li')?.querySelector('.project')?.textContent?.trim()).toBe(
      '測試成果乙',
    );
    expect(textsOf(article, 'h3')).toContain('測試成果甲');
  });

  // 成果依亮點排序而不是時間，時間欄寫日期看起來像排錯了；改放和成長歷程里程碑同一套的 commit 風格標籤。
  it('每項成果的時間欄顯示 commit 風格標籤，不顯示日期', async () => {
    const page = await openRoute('/', fakeSiteContent());

    const [experience] = experienceArticles(page);
    expect(textsOf(experience, '.achievement > .when')).toEqual([
      'docs(test)',
      'perf(test)',
      'feat(test-agent)',
    ]);
    expect(experience.textContent).not.toContain('2025-06');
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

describe('主頁路由：帶數字的成果', () => {
  it('帶數字的成果顯示每一組標價籤（優化前 → 優化後與幅度）', async () => {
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
  });

  it('定性成果沒有標價籤', async () => {
    const page = await openRoute('/', fakeSiteContent());

    for (const title of ['測試成果甲', '測試成果丙']) {
      expect(achievementCard(page, title).querySelector('.price-tag')).toBeNull();
    }
  });

  it('帶數字與定性成果混排時，仍依亮點排序', async () => {
    const page = await openRoute('/', fakeSiteContent());

    const titles = textsOf(experienceArticles(page)[0], 'h3');
    expect(titles).toEqual(['測試成果甲', '測試成果乙', '測試成果丙']);
    expect(achievementCard(page, '測試成果乙').querySelector('.price-tag')).not.toBeNull();
  });
});

describe('主頁路由：怎麼做到的', () => {
  // 帶數字的成果在型別上一定有做法與量測條件，所以一定有這列；定性成果沒填就沒有。
  it('帶數字的成果與有填做法的定性成果顯示這列，沒填的定性成果不顯示', async () => {
    const page = await openRoute('/', fakeSiteContent());

    expect(rowButton(achievementCard(page, '測試成果乙'), '怎麼做到的')).not.toBeNull();
    expect(rowButton(achievementCard(page, '測試成果丙'), '怎麼做到的')).not.toBeNull();
    expect(rowButton(achievementCard(page, '測試成果甲'), '怎麼做到的')).toBeNull();
  });

  // 量測條件併在「怎麼做到的」裡，不另開展開列。
  it('成果卡上只有「怎麼做到的」一個展開列', async () => {
    const page = await openRoute('/', fakeSiteContent());

    expect(textsOf(achievementCard(page, '測試成果乙'), 'button')).toEqual(['怎麼做到的']);
    expect(textsOf(achievementCard(page, '測試成果丙'), 'button')).toEqual(['怎麼做到的']);
  });

  it('預設收合，點擊後展開顯示做法文字，aria-expanded 隨之改變', async () => {
    const page = await openRoute('/', fakeSiteContent());

    const button = rowButton(achievementCard(page, '測試成果丙'), '怎麼做到的');
    const panel = page.querySelector<HTMLElement>(`#${button?.getAttribute('aria-controls')}`);
    expect(panel).not.toBeNull();
    expect(button?.getAttribute('aria-expanded')).toBe('false');
    expect(panel?.hidden).toBe(true);

    button?.click();
    await settle();
    expect(button?.getAttribute('aria-expanded')).toBe('true');
    expect(panel?.hidden).toBe(false);
    expect(panel?.textContent?.trim()).toBe('丙的做法說明。');

    button?.click();
    await settle();
    expect(button?.getAttribute('aria-expanded')).toBe('false');
    expect(panel?.hidden).toBe(true);
  });

  it('帶數字的成果展開後，做法下面多一行量測說明（條件與量測方式）', async () => {
    const page = await openRoute('/', fakeSiteContent());

    expect(textsOf(howItWasDonePanel(page, '測試成果乙'), 'p, figcaption')).toEqual([
      '乙的做法說明。',
      '量測：測試用條件：1,000 筆資料；測試用量測方式。',
    ]);
  });

  // 卡片上不放數字區，想查證的人展開後看量測表：優化前、優化後與量測說明。
  it('帶數字的成果展開後有量測表，每個指標一列', async () => {
    const page = await openRoute('/', fakeSiteContent());

    const table = howItWasDonePanel(page, '測試成果乙').querySelector('table');
    const rows = Array.from(table?.querySelectorAll('tbody tr') ?? [], (row) =>
      Array.from(row.children, (cell) => cell.textContent?.trim()),
    );
    expect(rows).toEqual([
      ['測試載入', '20 秒', '2 秒'],
      ['測試互動', '900 毫秒', '90 毫秒'],
    ]);
  });

  // 一張卡講兩種情境時，做法和摘要一樣分段。
  it('做法裡的換行分成獨立的段落，量測說明接在最後', async () => {
    const page = await openRoute(
      '/',
      withHowItWasDone(fakeSiteContent(), '情境一：乙一。\n情境二：乙二。'),
    );

    expect(textsOf(howItWasDonePanel(page, '測試成果乙'), 'p, figcaption')).toEqual([
      '情境一：乙一。',
      '情境二：乙二。',
      '量測：測試用條件：1,000 筆資料；測試用量測方式。',
    ]);
  });

  it('有團隊分工時，量測說明再加上團隊分工', async () => {
    const page = await openRoute('/', withTeamSplit(fakeSiteContent(), '測試用團隊分工'));

    expect(textsOf(howItWasDonePanel(page, '測試成果乙'), 'p, figcaption')).toContain(
      '量測：測試用條件：1,000 筆資料；測試用量測方式；團隊分工：測試用團隊分工。',
    );
  });

  // 紙上只印摘要與標價籤：做法與量測說明留給網站與面試。
  it('成果卡沒有列印用的精簡段', async () => {
    const page = await openRoute('/', fakeSiteContent());

    expect(achievementCard(page, '測試成果乙').querySelector('.print-only')).toBeNull();
  });

  it('是原生按鈕，鍵盤（Enter、空白鍵）可以操作', async () => {
    const page = await openRoute('/', fakeSiteContent());

    const button = rowButton(achievementCard(page, '測試成果乙'), '怎麼做到的');
    expect(button?.tagName).toBe('BUTTON');
    expect(button?.type).toBe('button');
    expect(button?.disabled).toBe(false);
  });

  function howItWasDonePanel(page: HTMLElement, title: string): HTMLElement {
    const button = rowButton(achievementCard(page, title), '怎麼做到的');
    const panel = page.querySelector<HTMLElement>(`#${button?.getAttribute('aria-controls')}`);
    if (!panel) {
      throw new Error(`找不到「${title}」的做法面板`);
    }
    return panel;
  }

  function withHowItWasDone(content: SiteContent, howItWasDone: string): SiteContent {
    const [experience] = content.experiences;
    return {
      ...content,
      experiences: [
        {
          ...experience,
          achievements: experience.achievements.map((achievement) =>
            achievement.title === '測試成果乙' ? { ...achievement, howItWasDone } : achievement,
          ),
        },
      ],
    };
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
