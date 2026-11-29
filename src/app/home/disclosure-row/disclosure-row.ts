import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';

/** 成果卡下緣的一列展開列（證據、怎麼做到的）：預設收合，每列各自記住展開狀態，內容由使用端投影。 */
@Component({
  selector: 'app-disclosure-row',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './disclosure-row.html',
  styleUrl: './disclosure-row.scss',
})
export class DisclosureRow {
  readonly label = input.required<string>();
  /** 內容區塊的 id，給 `aria-controls` 指向；由使用端保證在頁面中不重複。 */
  readonly panelId = input.required<string>();

  protected readonly expanded = signal(false);

  protected toggle(): void {
    this.expanded.update((expanded) => !expanded);
  }
}
