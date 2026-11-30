import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { fakeSiteContent } from '../../../testing/fake-site-content';
import { openRoute, settle } from '../../../testing/open-route';
import { rowButton, textsOf } from '../../../testing/page-queries';

const CASE_STUDY_URL = '/case-studies/calendar-performance';

describe('案例研究路由：行事曆效能優化', () => {
  it('抬頭給結論，接著依序是各階段與判斷', async () => {
    const page = await openRoute(CASE_STUDY_URL, fakeSiteContent());

    expect(page.querySelector('h1')?.textContent?.trim()).toBe('測試案例研究');
    expect(page.textContent).toContain('測試案例研究的一句話。');
    expect(textsOf(page, 'h2')).toEqual(['測試階段一標題', '測試階段二標題', '測試判斷標題']);
  });

  it('抬頭依序列出方法論的步驟', async () => {
    const page = await openRoute(CASE_STUDY_URL, fakeSiteContent());

    const intro = page.querySelector<HTMLElement>('main header');
    expect(textsOf(intro ?? page, 'ol > li')).toEqual(['測試步驟甲', '測試步驟乙']);
  });

  it('抬頭下方有「案例研究」「親手試試」兩個 tab，預設顯示案例研究、還沒載入 Demo', async () => {
    const page = await openRoute(CASE_STUDY_URL, fakeSiteContent());

    const [read, demo] = tabs(page);
    expect(textsOf(page, '[role="tab"]')).toEqual(['案例研究', '親手試試']);
    expect(read.getAttribute('aria-selected')).toBe('true');
    expect(demo.getAttribute('aria-selected')).toBe('false');
    expect(panelOf(page, read).hidden).toBe(false);
    expect(panelOf(page, demo).hidden).toBe(true);
    expect(panelOf(page, read).textContent).toContain('測試階段一標題');
    expect(panelOf(page, demo).querySelector('button')).toBeNull();
  });

  it('點「親手試試」切換內容，案例研究的內容藏起來', async () => {
    const page = await openRoute(CASE_STUDY_URL, fakeSiteContent());
    const [read, demo] = tabs(page);

    demo.click();
    await settle();

    expect(demo.getAttribute('aria-selected')).toBe('true');
    expect(panelOf(page, demo).hidden).toBe(false);
    expect(panelOf(page, read).hidden).toBe(true);
  });

  it('方向鍵在兩個 tab 間切換，焦點跟著移動；只有選取的 tab 在 Tab 鍵順序裡', async () => {
    const page = await openRoute(CASE_STUDY_URL, fakeSiteContent());
    const [read, demo] = tabs(page);
    expect(read.tabIndex).toBe(0);
    expect(demo.tabIndex).toBe(-1);

    read.focus();
    read.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    await settle();

    expect(demo.getAttribute('aria-selected')).toBe('true');
    expect(document.activeElement).toBe(demo);
    expect(demo.tabIndex).toBe(0);
    expect(read.tabIndex).toBe(-1);

    demo.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }));
    await settle();
    expect(read.getAttribute('aria-selected')).toBe('true');
    expect(document.activeElement).toBe(read);
  });

  it('每個階段在自己的段落裡用標價籤呈現結果與測試條件', async () => {
    const page = await openRoute(CASE_STUDY_URL, fakeSiteContent());

    const stageOne = stageCard(page, '測試階段一標題');
    const tags = Array.from(stageOne.querySelectorAll('.price-tag'), (tag) => tag.textContent);
    expect(tags).toHaveLength(1);
    expect(tags[0]).toContain('測試初始渲染');
    expect(tags[0]).toContain('30 秒');
    expect(tags[0]).toContain('3秒');
    expect(tags[0]).toContain('縮短約 90%');
    expect(stageOne.textContent).toContain('測試條件：500 筆');

    const stageTwo = stageCard(page, '測試階段二標題');
    expect(stageTwo.querySelectorAll('.price-tag')).toHaveLength(1);
    expect(stageTwo.querySelector('.price-tag')?.textContent).toContain('400毫秒');
    expect(stageTwo.textContent).toContain('測試條件：800 筆');
  });

  it('有根因的階段用 inline SVG 圖解畫出三個步驟，圖解的說明併在根因文字裡，也是圖的文字替代說明', async () => {
    const page = await openRoute(CASE_STUDY_URL, fakeSiteContent());

    const stageOne = stageCard(page, '測試階段一標題');
    expect(stageOne.textContent).toContain('根因段落。');
    const figures = page.querySelectorAll('figure:has(svg)');
    expect(figures).toHaveLength(1);
    const [figure] = Array.from(figures);
    expect(stageOne.contains(figure)).toBe(true);
    const svg = figure.querySelector('svg');
    expect(svg?.getAttribute('role')).toBe('img');
    expect(svg?.getAttribute('aria-label')).toBe('測試圖解');
    expect(svg?.textContent).toContain('測試步驟一');
    expect(svg?.textContent).toContain('測試步驟三');
    expect(svg?.textContent).toContain('測試循環');
    const description = page.querySelector(`#${svg?.getAttribute('aria-describedby')}`);
    expect(description?.textContent).toContain('測試圖解');
    expect(description?.textContent).toContain('測試圖解的文字說明。');
    expect(stageOne.contains(description)).toBe(true);
    expect(figure.contains(description)).toBe(false);
  });

  it('每項修正標示是可控的修正還是不可控的第三方緩解，有量到的才列省下的時間', async () => {
    const page = await openRoute(CASE_STUDY_URL, fakeSiteContent());

    const controllable = fixItem(page, '測試可控修正');
    expect(controllable.textContent).toContain('可控');
    expect(controllable.textContent).not.toContain('不可控');
    expect(controllable.textContent).toContain('省下約 20 秒');
    expect(controllable.textContent).toContain('可控修正的說明。');
    const thirdParty = fixItem(page, '測試第三方緩解');
    expect(thirdParty.textContent).toContain('不可控');
    expect(thirdParty.textContent).not.toContain('省下');
    expect(stageCard(page, '測試階段二標題').textContent).toContain('元件池的說明。');
  });

  it('有示意程式碼的修正多一列預設收合的展開列，每段都標示「示意」', async () => {
    const page = await openRoute(CASE_STUDY_URL, fakeSiteContent());

    expect(rowButton(fixItem(page, '測試第三方緩解'), '示意程式碼')).toBeNull();
    const button = rowButton(fixItem(page, '測試可控修正'), '示意程式碼');
    const panel = page.querySelector<HTMLElement>(`#${button?.getAttribute('aria-controls')}`);
    expect(button?.getAttribute('aria-expanded')).toBe('false');
    expect(panel?.hidden).toBe(true);

    button?.click();
    await settle();
    expect(panel?.hidden).toBe(false);
    const samples = Array.from(panel?.querySelectorAll('figure') ?? []);
    expect(samples).toHaveLength(2);
    for (const sample of samples) {
      expect(sample.querySelector('figcaption')?.textContent).toContain('示意');
    }
    expect(samples[0].querySelector('figcaption')?.textContent).toContain('測試 Before');
    expect(samples[0].querySelector('pre')?.textContent).toBe('const before = 1;');
  });

  it('以為什麼不升級的判斷作結', async () => {
    const page = await openRoute(CASE_STUDY_URL, fakeSiteContent());

    expect(section(page, '測試判斷').textContent).toContain('判斷段落。');
  });

  it('有回到主頁的連結', async () => {
    const page = await openRoute(CASE_STUDY_URL, fakeSiteContent());

    const hrefs = Array.from(page.querySelectorAll('a'), (link) => link.getAttribute('href'));
    expect(hrefs).toContain('./');
  });

  it('分頁標題是案例研究名稱加上姓名', async () => {
    await openRoute(CASE_STUDY_URL, fakeSiteContent());

    expect(TestBed.inject(Title).getTitle()).toBe('測試案例研究｜案例研究｜王小明 Ming Wang');
  });
});

function section(page: HTMLElement, label: string): HTMLElement {
  const found = page.querySelector<HTMLElement>(`section[aria-label="${label}"]`);
  if (!found) {
    throw new Error(`找不到段落「${label}」`);
  }
  return found;
}

// 階段卡以標題當無障礙名稱（aria-labelledby），用標題文字找。
function stageCard(page: HTMLElement, heading: string): HTMLElement {
  const title = Array.from(page.querySelectorAll('h2')).find(
    (element) => element.textContent?.trim() === heading,
  );
  const card = title?.closest<HTMLElement>('section');
  if (!card || card.getAttribute('aria-labelledby') !== title?.id) {
    throw new Error(`找不到以「${heading}」為名稱的階段卡`);
  }
  return card;
}

function fixItem(page: HTMLElement, title: string): HTMLElement {
  const item = Array.from(page.querySelectorAll<HTMLElement>('li')).find(
    (element) => element.querySelector('strong')?.textContent?.trim() === title,
  );
  if (!item) {
    throw new Error(`找不到修正「${title}」`);
  }
  return item;
}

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
