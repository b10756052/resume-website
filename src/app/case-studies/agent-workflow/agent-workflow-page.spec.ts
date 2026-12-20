import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { fakeSiteContent } from '../../../testing/fake-site-content';
import { openRoute, settle } from '../../../testing/open-route';
import { textsOf } from '../../../testing/page-queries';

const CASE_STUDY_URL = '/case-studies/agent-workflow';
const GATE_NAMES = ['測試調查', '測試規格', '測試核准', '測試實作', '測試審查', '測試交付'];

describe('案例研究路由：Agent 工作流', () => {
  // 流程由正下方的關卡列呈現，抬頭不再重複列一次關卡名稱。
  it('抬頭只給標題與結論，不重複列出關卡', async () => {
    const page = await openRoute(CASE_STUDY_URL, fakeSiteContent());

    expect(page.querySelector('h1')?.textContent?.trim()).toBe('測試工作流');
    const intro = page.querySelector<HTMLElement>('main header');
    expect(intro?.textContent).toContain('測試工作流的一句話。');
    expect(GATE_NAMES.some((name) => intro?.textContent?.includes(name))).toBe(false);
  });

  it('關卡列依序列出六道關卡，預設選取第一道，面板顯示它的規則、它防止的失敗與標示「示意」的片段', async () => {
    const page = await openRoute(CASE_STUDY_URL, fakeSiteContent());

    const gates = section(page, '六道關卡');
    const tabs = gateTabs(gates);
    expect(tabs.map((tab) => tab.textContent?.replace(/\s+/g, ''))).toEqual(
      GATE_NAMES.map((name, index) => `${index + 1}${name}`),
    );
    expect(selectedTabs(tabs)).toEqual(['測試調查']);
    const panel = visiblePanel(gates);
    expect(textsOf(panel, 'dt')).toEqual(['規則', '它防止的失敗', '示意片段']);
    expect(panel.textContent).toContain('測試調查的規則。');
    expect(panel.textContent).toContain('測試調查防止的失敗。');
    expect(panel.querySelector('figcaption')?.textContent).toContain('示意');
    expect(panel.querySelector('figcaption')?.textContent).toContain('測試調查的片段說明');
    expect(panel.querySelector('pre')?.textContent).toBe('- [ ] 測試調查的片段');
    expect(panel.getAttribute('aria-labelledby')).toBe(tabs[0].id);
    expect(tabs[0].getAttribute('aria-controls')).toBe(panel.id);
  });

  it('點選某個關卡，面板換成那一道的規則、它防止的失敗與標示「示意」的片段', async () => {
    const page = await openRoute(CASE_STUDY_URL, fakeSiteContent());

    const gates = section(page, '六道關卡');
    const tabs = gateTabs(gates);
    tabs[4].click();
    await settle();

    expect(selectedTabs(tabs)).toEqual(['測試審查']);
    const panel = visiblePanel(gates);
    expect(panel.textContent).toContain('測試審查的規則。');
    expect(panel.textContent).toContain('測試審查防止的失敗。');
    expect(panel.querySelector('figcaption')?.textContent).toContain('示意');
    expect(panel.querySelector('pre')?.textContent).toBe('- [ ] 測試審查的片段');
    expect(panel.getAttribute('aria-labelledby')).toBe(tabs[4].id);
  });

  it('方向鍵在關卡間移動選取（頭尾循環），Home／End 跳到頭尾；焦點跟著移動，只有選取的關卡在 Tab 鍵順序裡', async () => {
    const page = await openRoute(CASE_STUDY_URL, fakeSiteContent());

    const gates = section(page, '六道關卡');
    const tabs = gateTabs(gates);
    const press = async (key: string) => {
      document.activeElement?.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
      await settle();
    };
    tabs[0].focus();

    await press('ArrowRight');
    expect(selectedTabs(tabs)).toEqual(['測試規格']);
    expect(document.activeElement).toBe(tabs[1]);
    expect(visiblePanel(gates).textContent).toContain('測試規格的規則。');

    await press('End');
    expect(selectedTabs(tabs)).toEqual(['測試交付']);
    expect(document.activeElement).toBe(tabs[5]);

    await press('ArrowRight');
    expect(selectedTabs(tabs)).toEqual(['測試調查']);

    await press('ArrowLeft');
    expect(selectedTabs(tabs)).toEqual(['測試交付']);

    await press('Home');
    expect(selectedTabs(tabs)).toEqual(['測試調查']);
    expect(document.activeElement).toBe(tabs[0]);
    expect(tabs.map((tab) => tab.tabIndex)).toEqual([0, -1, -1, -1, -1, -1]);
  });

  it('實戰紀錄列出實際案例的情境與效果', async () => {
    const page = await openRoute(CASE_STUDY_URL, fakeSiteContent());

    const record = section(page, '實戰紀錄');
    expect(record.textContent).toContain('測試實戰紀錄的開場。');
    const cases = Array.from(record.querySelectorAll<HTMLElement>('ul.cases > li'));
    expect(cases.map((item) => item.querySelector('strong')?.textContent?.trim())).toEqual([
      '測試情境一',
      '測試情境二',
    ]);
    expect(cases[1].textContent).toContain('測試原估 9 小時約 3 小時完成。');
  });

  it('持續優化是一張碰到的狀況 → 補上的規則對照表', async () => {
    const page = await openRoute(CASE_STUDY_URL, fakeSiteContent());

    const optimization = section(page, '持續優化');
    expect(optimization.textContent).toContain('測試持續優化的開場。');
    const table = optimization.querySelector('table');
    expect(textsOf(table ?? page, 'thead th')).toEqual(['碰到的狀況', '補上的規則']);
    const rows = Array.from(table?.querySelectorAll('tbody tr') ?? [], (row) =>
      textsOf(row, 'th, td'),
    );
    expect(rows).toEqual([
      ['測試失敗一', '測試規則一'],
      ['測試失敗二', '測試規則二'],
    ]);
  });

  it('附註本站也是用 Agent 工作流開發的', async () => {
    const page = await openRoute(CASE_STUDY_URL, fakeSiteContent());

    expect(page.textContent).toContain('測試本站附註。');
  });

  it('有回到主頁的連結', async () => {
    const page = await openRoute(CASE_STUDY_URL, fakeSiteContent());

    const backLinks = Array.from(page.querySelectorAll('a')).filter(
      (link) => link.textContent?.trim() === '回到履歷',
    );
    expect(backLinks.length).toBeGreaterThan(0);
    expect(backLinks.every((link) => link.getAttribute('href') === './')).toBe(true);
  });

  it('頂欄姓名左邊有返回箭頭，連回履歷', async () => {
    const page = await openRoute(CASE_STUDY_URL, fakeSiteContent());

    const back = page.querySelector('header a[aria-label="回到履歷"]');
    expect(back?.getAttribute('href')).toBe('./');
    expect(back?.nextElementSibling?.classList.contains('me')).toBe(true);
  });

  it('分頁標題是案例研究名稱加上姓名', async () => {
    await openRoute(CASE_STUDY_URL, fakeSiteContent());

    expect(TestBed.inject(Title).getTitle()).toBe('測試工作流｜案例研究｜王小明 Ming Wang');
  });
});

function section(page: HTMLElement, heading: string): HTMLElement {
  const match = Array.from(page.querySelectorAll('h2')).find(
    (element) => element.textContent?.trim() === heading,
  );
  const container = match?.closest<HTMLElement>('section');
  if (!container) {
    throw new Error(`找不到段落「${heading}」`);
  }
  return container;
}

function gateTabs(gates: HTMLElement): HTMLElement[] {
  const tablist = gates.querySelector('[role="tablist"]');
  if (!tablist) {
    throw new Error('找不到關卡列');
  }
  return Array.from(tablist.querySelectorAll<HTMLElement>('[role="tab"]'));
}

/** 選取中的 tab 的關卡名稱（去掉序號）。 */
function selectedTabs(tabs: HTMLElement[]): string[] {
  return tabs
    .filter((tab) => tab.getAttribute('aria-selected') === 'true')
    .map((tab) => tab.textContent?.replace(/[\s\d]+/g, '') ?? '');
}

function visiblePanel(gates: HTMLElement): HTMLElement {
  const panels = Array.from(gates.querySelectorAll<HTMLElement>('[role="tabpanel"]'));
  const visible = panels.filter((panel) => !panel.hidden);
  if (visible.length !== 1) {
    throw new Error(`應該只有一個顯示中的面板，實際有 ${visible.length} 個`);
  }
  return visible[0];
}
