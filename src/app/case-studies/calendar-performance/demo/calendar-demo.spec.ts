import { fakeSiteContent } from '../../../../testing/fake-site-content';
import { openRoute, settle } from '../../../../testing/open-route';

const CASE_STUDY_URL = '/case-studies/calendar-performance';
// 結果表的格子只放數字，單位寫在表格標題。
const MILLISECONDS = /^\d[\d,]*$/;

// Demo 嵌在案例研究的「親手試試」tab 裡，從路由開啟後切過去。
// jsdom 沒有版面：只驗證說明、控制項與量測流程，不驗證數值大小，也不依賴 FullCalendar 的排版；
// 點日期需要 FullCalendar 的命中判斷，只在瀏覽器驗證。
describe('案例研究的親手試試 tab：行事曆優化前後 Demo', () => {
  it('說明怎麼操作，結果表標示是示意，標題由內容提供', async () => {
    const page = await openDemo();

    expect(page.textContent).toContain('測試操作說明');
    expect(page.querySelector('caption')?.textContent).toContain('示意');
    expect(page.querySelector('caption')?.textContent).toContain('測試結果標題');
    // 筆數只寫約略值（取到百位）：假內容每天 2 筆 × 31 天 = 62 筆。
    expect(page.querySelector('caption')?.textContent).toContain('約 100 筆行程');
  });

  it('預設是優化後，載入後自動渲染並量測一次', async () => {
    const page = await openDemo();

    expect(modeButton(page, '優化前').getAttribute('aria-pressed')).toBe('false');
    expect(modeButton(page, '優化後').getAttribute('aria-pressed')).toBe('true');
    await vi.waitFor(() => expect(resultCell(page, '初始渲染', '優化後')).toMatch(MILLISECONDS));
    expect(resultCell(page, '初始渲染', '優化前')).toBe('—');
    expect(resultCell(page, '點選日期的回應', '優化後')).toBe('—');
    expect(liveRegion(page).textContent).toMatch(/優化後・初始渲染：\d[\d,]* 毫秒/);
  });

  it('切換到優化前會重新渲染並量測，期間按鈕停用、顯示量測中，兩種模式的數字並排留在表上', async () => {
    const page = await openDemo();
    await vi.waitFor(() => expect(isMeasuring(page)).toBe(false));

    modeButton(page, '優化前').click();
    await settle();

    expect(modeButton(page, '優化前').getAttribute('aria-pressed')).toBe('true');
    expect(modeButton(page, '優化後').getAttribute('aria-pressed')).toBe('false');
    expect(rerenderButton(page).textContent?.trim()).toBe('量測中…');
    expect(rerenderButton(page).getAttribute('aria-disabled')).toBe('true');
    expect(modeButton(page, '優化後').getAttribute('aria-disabled')).toBe('true');
    expect(calendarMask(page)?.textContent?.trim()).toBe('量測中…');

    await vi.waitFor(() => expect(isMeasuring(page)).toBe(false));
    expect(rerenderButton(page).textContent?.trim()).toBe('重新渲染');
    expect(calendarMask(page)).toBeNull();
    expect(resultCell(page, '初始渲染', '優化前')).toMatch(MILLISECONDS);
    expect(resultCell(page, '初始渲染', '優化後')).toMatch(MILLISECONDS);
    expect(liveRegion(page).textContent).toContain('優化前');
  });

  it('按重新渲染會重新量測目前的模式，量測中焦點留在按鈕上', async () => {
    const page = await openDemo();
    await vi.waitFor(() => expect(isMeasuring(page)).toBe(false));

    rerenderButton(page).focus();
    rerenderButton(page).click();
    await settle();
    expect(rerenderButton(page).textContent?.trim()).toBe('量測中…');
    expect(document.activeElement).toBe(rerenderButton(page));
    expect(modeButton(page, '優化後').getAttribute('aria-pressed')).toBe('true');

    await vi.waitFor(() => expect(isMeasuring(page)).toBe(false));
    expect(resultCell(page, '初始渲染', '優化後')).toMatch(MILLISECONDS);
  });

  it('切回案例研究再回來視為第一次打開：回到優化後、結果表重置後重新量測', async () => {
    const page = await openDemo();
    await vi.waitFor(() => expect(isMeasuring(page)).toBe(false));
    modeButton(page, '優化前').click();
    await settle();
    await vi.waitFor(() => expect(resultCell(page, '初始渲染', '優化前')).toMatch(MILLISECONDS));

    tab(page, '案例研究').click();
    await settle();
    tab(page, '親手試試').click();
    await settle();
    await vi.waitFor(() => button(page, '優化後'));

    expect(modeButton(page, '優化後').getAttribute('aria-pressed')).toBe('true');
    expect(resultCell(page, '初始渲染', '優化前')).toBe('—');
    await vi.waitFor(() => expect(resultCell(page, '初始渲染', '優化後')).toMatch(MILLISECONDS));
  });
});

async function openDemo(): Promise<HTMLElement> {
  const page = await openRoute(CASE_STUDY_URL, fakeSiteContent());
  tab(page, '親手試試').click();
  await settle();
  await vi.waitFor(() => button(page, '優化後'));
  return page;
}

// 量測初始渲染時月曆上蓋一層遮罩，讀者點不到月曆；遮罩在月曆區域裡，寫著「量測中…」。
function calendarMask(page: HTMLElement): HTMLElement | null {
  return page.querySelector<HTMLElement>('[role="region"][aria-label="月曆"] .mask');
}

function tab(page: HTMLElement, label: string): HTMLButtonElement {
  const found = Array.from(page.querySelectorAll<HTMLButtonElement>('[role="tab"]')).find(
    (element) => element.textContent?.trim() === label,
  );
  if (!found) {
    throw new Error(`找不到 tab「${label}」`);
  }
  return found;
}

function button(page: HTMLElement, label: string): HTMLButtonElement {
  const found = Array.from(page.querySelectorAll('button')).find(
    (element) => element.textContent?.trim() === label,
  );
  if (!found) {
    throw new Error(`找不到按鈕「${label}」`);
  }
  return found;
}

function modeButton(page: HTMLElement, label: '優化前' | '優化後'): HTMLButtonElement {
  return button(page, label);
}

// 量測中按鈕文字會變，用它所在的控制列找：控制列裡唯一沒有 aria-pressed 的按鈕。
function rerenderButton(page: HTMLElement): HTMLButtonElement {
  const found = page.querySelector<HTMLButtonElement>(
    '[aria-label="Demo 控制項"] button:not([aria-pressed])',
  );
  if (!found) {
    throw new Error('找不到重新渲染按鈕');
  }
  return found;
}

// 結果表：列首是量測項目，欄首是模式。
function resultCell(page: HTMLElement, metric: string, mode: '優化前' | '優化後'): string {
  const table = Array.from(page.querySelectorAll('table')).find((element) =>
    element.querySelector('thead')?.textContent?.includes('優化前'),
  );
  const column = Array.from(table?.querySelector('thead tr')?.children ?? []).findIndex(
    (header) => header.textContent?.trim() === mode,
  );
  const row = Array.from(table?.querySelectorAll('tbody tr') ?? []).find(
    (element) => element.querySelector('th')?.textContent?.trim() === metric,
  );
  const cell = row?.children.item(column);
  if (!cell || column < 0) {
    throw new Error(`找不到「${metric}」的「${mode}」結果`);
  }
  return cell.textContent?.trim() ?? '';
}

// 量測中按鈕只標 aria-disabled，焦點才不會掉；預先產生的 HTML 才用 disabled。
function isMeasuring(page: HTMLElement): boolean {
  return rerenderButton(page).getAttribute('aria-disabled') === 'true';
}

function liveRegion(page: HTMLElement): HTMLElement {
  const found = page.querySelector<HTMLElement>('[aria-live="polite"]');
  if (!found) {
    throw new Error('找不到念出結果的 aria-live 區域');
  }
  return found;
}
