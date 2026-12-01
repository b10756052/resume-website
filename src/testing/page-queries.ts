/** 路由測試共用的畫面查詢：只用使用者看得到的結構（區塊名稱、標題、按鈕文字）找元素。 */

export function experienceArticles(page: HTMLElement): HTMLElement[] {
  return Array.from(page.querySelectorAll<HTMLElement>('section[aria-label="工作經歷"] article'));
}

export function textsOf(root: ParentNode, selector: string): string[] {
  return Array.from(
    root.querySelectorAll(selector),
    (element) => element.textContent?.trim() ?? '',
  );
}

/** 依 aria-label 找區塊或段落（主頁的各區塊、案例研究的段落都用 aria-label 命名）。 */
export function sectionByLabel(page: HTMLElement, label: string): HTMLElement {
  const section = page.querySelector<HTMLElement>(`section[aria-label="${label}"]`);
  if (!section) {
    throw new Error(`找不到「${label}」`);
  }
  return section;
}

export function achievementCard(page: HTMLElement, title: string): HTMLElement {
  const heading = Array.from(page.querySelectorAll('h3')).find(
    (element) => element.textContent?.trim() === title,
  );
  const card = heading?.closest<HTMLElement>('li');
  if (!card) {
    throw new Error(`找不到成果「${title}」`);
  }
  return card;
}

// 成果卡下緣的展開列（證據、怎麼做到的）都是按鈕，用按鈕文字找。
export function rowButton(card: HTMLElement, label: string): HTMLButtonElement | null {
  return (
    Array.from(card.querySelectorAll('button')).find(
      (button) => button.textContent?.trim() === label,
    ) ?? null
  );
}
