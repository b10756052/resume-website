import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Evidence, Metric } from '../../content/content.model';
import { MeasureTable } from '../../shared/measure-table/measure-table';
import { DisclosureRow } from '../../shared/disclosure-row/disclosure-row';

/**
 * 成果卡下緣的「怎麼做到的」展開列：給有興趣的人看做法，預設收合。
 * 帶數字的成果在做法下面多一行量測說明，交代標價籤的數字怎麼量的。
 */
@Component({
  selector: 'app-how-it-was-done-panel',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DisclosureRow, MeasureTable],
  templateUrl: './how-it-was-done-panel.html',
  styleUrl: './how-it-was-done-panel.scss',
})
export class HowItWasDonePanel {
  readonly text = input.required<string>();
  /** 只有帶數字的成果有。 */
  readonly evidence = input<Evidence>();
  /** 卡片上不放數字，把量測表收進這裡，量測說明變成表格下的說明列。 */
  readonly metrics = input<readonly Metric[]>();
  /** 只用來組 `aria-controls` 的 id；成果 id 在全部成果中不重複，id 才不會撞。 */
  readonly achievementId = input.required<string>();

  protected readonly panelId = computed(() => `how-it-was-done-${this.achievementId()}`);

  /** 一張卡講兩種情境時，做法和摘要一樣用換行分段。 */
  protected readonly paragraphs = computed(() => this.text().split('\n'));

  protected readonly measurement = computed(() => {
    const evidence = this.evidence();
    return evidence ? this.measurementText(evidence) : undefined;
  });

  private measurementText({ condition, method, teamSplit }: Evidence): string {
    // 條件與量測方式各自帶結尾標點，照原樣接起來（見 Evidence 的說明）。
    // 只有確實有團隊分工時才寫；本人獨立完成的不標。
    const team = teamSplit ? `團隊分工：${teamSplit}。` : '';
    return `量測：${condition}${method}${team}`;
  }
}
