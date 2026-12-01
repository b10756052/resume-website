import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { fakeSiteContent } from '../../../testing/fake-site-content';
import { openRoute } from '../../../testing/open-route';
import { textsOf } from '../../../testing/page-queries';

const CASE_STUDY_URL = '/case-studies/agent-workflow';
const GATE_NAMES = ['測試調查', '測試規格', '測試核准', '測試實作', '測試審查', '測試交付'];

describe('案例研究路由：Agent 工作流', () => {
  it('抬頭給結論，並依流程順序列出六道關卡當概覽', async () => {
    const page = await openRoute(CASE_STUDY_URL, fakeSiteContent());

    expect(page.querySelector('h1')?.textContent?.trim()).toBe('測試工作流');
    expect(page.textContent).toContain('測試工作流的一句話。');
    const intro = page.querySelector<HTMLElement>('main header');
    expect(textsOf(intro ?? page, 'ol > li')).toEqual(GATE_NAMES);
  });

  // 互動導覽（ticket 11）之前，也是沒有 JavaScript 時的樣子：每道關卡的三段內容都直接讀得到。
  it('六道關卡依序展開規則、它防止的失敗與標示「示意」的片段，不藏在互動元件後面', async () => {
    const page = await openRoute(CASE_STUDY_URL, fakeSiteContent());

    const gates = section(page, '六道關卡');
    expect(textsOf(gates, 'h3')).toEqual(GATE_NAMES);
    const review = gateItem(gates, '測試審查');
    expect(textsOf(review, 'dt')).toEqual(['規則', '它防止的失敗', '示意片段']);
    expect(review.textContent).toContain('測試審查的規則。');
    expect(review.textContent).toContain('測試審查防止的失敗。');
    expect(review.querySelector('figcaption')?.textContent).toContain('示意');
    expect(review.querySelector('figcaption')?.textContent).toContain('測試審查的片段說明');
    expect(review.querySelector('pre')?.textContent).toBe('- [ ] 測試審查的片段');
    expect(gates.querySelector('[hidden]')).toBeNull();
  });

  // 用原生 <details>：預先產生的 HTML 預設展開，沒有 JavaScript 也讀得到，讀完可以自己收合。
  it('每道關卡預設展開，點標題可以收合再展開', async () => {
    const page = await openRoute(CASE_STUDY_URL, fakeSiteContent());

    const gates = Array.from(section(page, '六道關卡').querySelectorAll('details'));
    expect(gates).toHaveLength(GATE_NAMES.length);
    expect(gates.every((gate) => gate.open)).toBe(true);
    const investigation = gates[0];
    expect(investigation.querySelector('summary')?.textContent).toContain('測試調查');

    investigation.querySelector('summary')?.click();
    expect(investigation.open).toBe(false);
    investigation.querySelector('summary')?.click();
    expect(investigation.open).toBe(true);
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

function gateItem(gates: HTMLElement, name: string): HTMLElement {
  const heading = Array.from(gates.querySelectorAll('h3')).find(
    (element) => element.textContent?.trim() === name,
  );
  const item = heading?.closest<HTMLElement>('li');
  if (!item) {
    throw new Error(`找不到關卡「${name}」`);
  }
  return item;
}
