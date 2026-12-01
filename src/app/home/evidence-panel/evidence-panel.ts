import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Evidence } from '../../content/content.model';
import { DisclosureRow } from '../../shared/disclosure-row/disclosure-row';

/** 成果卡下緣的「證據」展開列：預設收合，展開後列出量測條件、量測方式，有團隊分工時再列分工。 */
@Component({
  selector: 'app-evidence-panel',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DisclosureRow],
  templateUrl: './evidence-panel.html',
  styleUrl: './evidence-panel.scss',
})
export class EvidencePanel {
  readonly evidence = input.required<Evidence>();
  /** 只用來組 `aria-controls` 的 id；成果 id 在全部成果中不重複，id 才不會撞。 */
  readonly achievementId = input.required<string>();

  protected readonly panelId = computed(() => `evidence-${this.achievementId()}`);

  /** 紙上沒有展開按鈕，證據改印成一段（DESIGN.md Layout 列印）；欄位和展開後的定義列相同。 */
  protected readonly printText = computed(() => {
    const { condition, method, teamSplit } = this.evidence();
    const parts = [`條件：${condition}`, `量測方式：${method}`];
    // 和定義列一樣：只有確實有團隊分工時才寫。
    if (teamSplit) {
      parts.push(`團隊分工：${teamSplit}`);
    }
    return parts.join('；');
  });
}
