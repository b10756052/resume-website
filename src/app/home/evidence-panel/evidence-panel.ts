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
}
