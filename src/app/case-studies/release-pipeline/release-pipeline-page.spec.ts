import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { fakeSiteContent } from '../../../testing/fake-site-content';
import { openRoute, settle } from '../../../testing/open-route';
import { rowButton, sectionByLabel, textsOf } from '../../../testing/page-queries';

const CASE_STUDY_URL = '/case-studies/release-pipeline';

describe('案例研究路由：共用套件發版與 hotfix 自動化', () => {
  it('抬頭依序給每條 pipeline 的結論、規模，標價籤放例行發版的人工投入', async () => {
    const page = await openRoute(CASE_STUDY_URL, fakeSiteContent());

    const intro = page.querySelector<HTMLElement>('main header') ?? page;
    expect(intro.querySelector('h1')?.textContent?.trim()).toBe('測試發版案例');
    expect(textsOf(intro, '.lede')).toEqual(['測試例行結論。', '測試緊急結論。']);
    expect(textsOf(intro, '.scale li').map(collapse)).toEqual(['7個測試套件', '2個測試專案']);
    const tag = intro.querySelector('.price-tag')?.textContent ?? '';
    expect(tag).toContain('測試人工投入');
    expect(tag).toContain('約 50 分鐘');
    expect(tag).toContain('每次省下約 50 分鐘');
  });

  it('每條 pipeline 一個 tab，預設選第一個，面板顯示它的分支標題、條件與流程說明', async () => {
    const page = await openRoute(CASE_STUDY_URL, fakeSiteContent());

    const [routine, urgent] = tabs(page);
    expect(textsOf(page, '[role="tab"]')).toEqual(['測試例行', '測試緊急']);
    expect(routine.getAttribute('aria-selected')).toBe('true');
    expect(urgent.getAttribute('aria-selected')).toBe('false');
    const panel = panelOf(page, routine);
    expect(panel.hidden).toBe(false);
    expect(panel.querySelector('h2')?.textContent?.trim()).toBe('main → qa');
    expect(panel.textContent).toContain('測試例行條件');
    expect(panel.textContent).toContain('測試例行流程說明。');
    expect(panelOf(page, urgent).hidden).toBe(true);
  });

  it('點另一個 tab 換成那條 pipeline 的內容', async () => {
    const page = await openRoute(CASE_STUDY_URL, fakeSiteContent());
    const [routine, urgent] = tabs(page);

    urgent.click();
    await settle();

    expect(urgent.getAttribute('aria-selected')).toBe('true');
    expect(panelOf(page, urgent).hidden).toBe(false);
    expect(panelOf(page, urgent).querySelector('h2')?.textContent?.trim()).toBe('prod、qa');
    expect(panelOf(page, routine).hidden).toBe(true);
  });

  // 和 Agent 頁的關卡列同一套鍵盤行為（2026-12-02 架構檢查：第三組 tabs 出現時補齊 Home／End）。
  it('方向鍵在 tab 間切換（頭尾循環），Home／End 跳到頭尾，按鍵不捲動頁面；焦點跟著移動，只有選取的 tab 在 Tab 鍵順序裡', async () => {
    const page = await openRoute(CASE_STUDY_URL, fakeSiteContent());
    const [routine, urgent] = tabs(page);
    /** 送出按鍵，回傳預設動作（捲動頁面）有沒有被擋掉。 */
    const press = async (key: string) => {
      const event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true });
      document.activeElement?.dispatchEvent(event);
      await settle();
      return event.defaultPrevented;
    };
    routine.focus();

    expect(await press('ArrowRight')).toBe(true);
    expect(urgent.getAttribute('aria-selected')).toBe('true');
    expect(document.activeElement).toBe(urgent);
    expect([routine.tabIndex, urgent.tabIndex]).toEqual([-1, 0]);

    await press('ArrowRight');
    expect(routine.getAttribute('aria-selected')).toBe('true');

    await press('ArrowLeft');
    expect(urgent.getAttribute('aria-selected')).toBe('true');
    expect(document.activeElement).toBe(urgent);

    expect(await press('Home')).toBe(true);
    expect(routine.getAttribute('aria-selected')).toBe('true');
    expect(document.activeElement).toBe(routine);

    expect(await press('End')).toBe(true);
    expect(urgent.getAttribute('aria-selected')).toBe('true');
    expect(document.activeElement).toBe(urgent);
  });

  it('流程圖由上而下列出每一列：框起來的組有標籤與泳道，發佈正式版的步驟另外標出', async () => {
    const page = await openRoute(CASE_STUDY_URL, fakeSiteContent());

    const flow = panelOf(page, tabs(page)[0]).querySelector<HTMLElement>('figure.flow');
    expect(flow?.getAttribute('aria-label')).toBe('測試例行流程');
    const rows = Array.from(flow?.querySelectorAll<HTMLElement>(':scope > ol > li') ?? []);
    expect(rows).toHaveLength(2);
    expect(rows[0].querySelector('.group-label')?.textContent?.trim()).toBe('測試同時跑');
    expect(textsOf(rows[0], '.lane-name')).toEqual(['測試泳道甲', '測試泳道乙']);
    expect(textsOf(rows[0], '.step-label')).toEqual(['測試檢查', '測試發佈甲', '測試發佈乙']);
    expect(textsOf(rows[0], '.step.release .step-label')).toEqual(['測試發佈甲', '測試發佈乙']);
    expect(textsOf(rows[0], '.step-note')).toEqual(['測試小字']);
    expect(textsOf(rows[1], '.step-label')).toEqual(['測試等待']);
  });

  it('流程圖的人工步驟另外標出，依序的組標示順序，箭頭旁可以有說明', async () => {
    const page = await openRoute(CASE_STUDY_URL, fakeSiteContent());

    const flow = panelOf(page, tabs(page)[1]).querySelector<HTMLElement>('figure.flow');
    expect(textsOf(flow ?? page, '.step.manual .step-label')).toEqual(['測試人工']);
    const sequential = flow?.querySelector<HTMLElement>('.group.sequential');
    expect(sequential?.querySelector('.group-label')?.textContent?.trim()).toBe('測試依序');
    expect(textsOf(sequential ?? page, '.step-label')).toEqual(['prod', 'qa']);
    expect(flow?.querySelector('.entry-note')?.textContent).toContain('測試通過才往下');
  });

  it('做法依序列出標題與說明；有示意 YAML 的多一列預設收合的展開列，標示「示意」', async () => {
    const page = await openRoute(CASE_STUDY_URL, fakeSiteContent());

    const panel = panelOf(page, tabs(page)[0]);
    const items = Array.from(panel.querySelectorAll<HTMLElement>('ul.practices > li'));
    expect(items.map((item) => item.querySelector('strong')?.textContent?.trim())).toEqual([
      '測試做法一',
      '測試做法二',
    ]);
    expect(items[1].textContent).toContain('測試做法二的說明。');
    expect(rowButton(items[1], '示意 YAML')).toBeNull();

    const button = rowButton(items[0], '示意 YAML');
    const code = page.querySelector<HTMLElement>(`#${button?.getAttribute('aria-controls')}`);
    expect(button?.getAttribute('aria-expanded')).toBe('false');
    expect(code?.hidden).toBe(true);
    button?.click();
    await settle();
    expect(code?.hidden).toBe(false);
    expect(code?.querySelector('figcaption')?.textContent).toContain('示意');
    expect(code?.querySelector('figcaption')?.textContent).toContain('測試 YAML 說明');
    expect(code?.querySelector('pre')?.textContent).toBe('stages: []');
  });

  it('判斷放在 tab 外面兩條共用：一句前提，接著粗體開頭的要點', async () => {
    const page = await openRoute(CASE_STUDY_URL, fakeSiteContent());

    const judgement = sectionByLabel(page, '測試判斷');
    expect(judgement.closest('[role="tabpanel"]')).toBeNull();
    expect(judgement.querySelector('h2')?.textContent?.trim()).toBe('測試判斷標題');
    expect(judgement.textContent).toContain('測試判斷前提：');
    const points = Array.from(judgement.querySelectorAll('li'));
    expect(points.map((point) => point.querySelector('strong')?.textContent?.trim())).toEqual([
      '測試要點一',
      '測試要點二',
    ]);
    expect(points[0].textContent).toContain('要點一的說明。');
  });

  it('有回到主頁的連結，分頁標題是案例研究名稱加上姓名', async () => {
    const page = await openRoute(CASE_STUDY_URL, fakeSiteContent());

    const hrefs = Array.from(page.querySelectorAll('a'), (link) => link.getAttribute('href'));
    expect(hrefs).toContain('./');
    expect(TestBed.inject(Title).getTitle()).toBe('測試發版案例｜案例研究｜王小明 Ming Wang');
  });
});

function tabs(page: HTMLElement): HTMLButtonElement[] {
  return Array.from(page.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
}

function panelOf(page: HTMLElement, tab: HTMLElement): HTMLElement {
  const panel = page.querySelector<HTMLElement>(`#${tab.getAttribute('aria-controls')}`);
  if (panel?.getAttribute('aria-labelledby') !== tab.id) {
    throw new Error(`找不到 tab「${tab.textContent?.trim()}」的內容`);
  }
  return panel;
}

function collapse(text: string): string {
  return text.replace(/\s+/g, '');
}
