import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';

/**
 * 優化後的行程內容：截斷判斷移出變更偵測路徑，滑鼠移入時才讀一次尺寸（和案例研究的示意程式碼一致）。
 * 由 eventContent callback 建立，元件會被重用，所以內容只從 input 來。
 */
@Component({
  selector: 'app-after-event-chip',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span class="time">{{ time() }}</span>
    <span #text class="text" [title]="tooltip()" (mouseenter)="checkTruncation(text)">{{
      content()
    }}</span>
  `,
  styleUrl: '../event-chip.scss',
})
export class AfterEventChip {
  readonly time = input.required<string>();
  readonly content = input.required<string>();
  protected readonly tooltip = signal('');

  protected checkTruncation(element: HTMLElement): void {
    // 只在使用者要看 tooltip 時讀一次尺寸
    const truncated = element.scrollWidth > element.clientWidth;
    this.tooltip.set(truncated ? this.content() : '');
  }
}
