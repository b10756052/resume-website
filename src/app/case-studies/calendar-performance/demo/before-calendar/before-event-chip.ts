import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * 優化前的行程內容：重現案例研究裡的共用截斷元件，「要不要顯示 tooltip」寫成 template 上的方法。
 * 用 Eager（舊版的預設）策略，每一輪變更偵測、每筆行程都讀一次元素尺寸，逼瀏覽器重算版面。
 */
@Component({
  selector: 'app-before-event-chip',
  // 優化前刻意重現案例研究的問題：Eager 讓每一輪變更偵測都檢查這個元件。
  // eslint-disable-next-line @angular-eslint/prefer-on-push-component-change-detection
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <span class="time">{{ time() }}</span>
    <span #text class="text" [title]="isTruncated(text) ? content() : ''">{{ content() }}</span>
  `,
  styleUrl: '../event-chip.scss',
})
export class BeforeEventChip {
  readonly time = input.required<string>();
  readonly content = input.required<string>();

  protected isTruncated(element: HTMLElement): boolean {
    // 讀取尺寸：逼瀏覽器先重算版面
    return element.scrollWidth > element.clientWidth;
  }
}
