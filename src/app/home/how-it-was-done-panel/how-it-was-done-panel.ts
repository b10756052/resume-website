import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { DisclosureRow } from '../../shared/disclosure-row/disclosure-row';

/** 成果卡下緣的「怎麼做到的」展開列：給有興趣的人看做法，預設收合。 */
@Component({
  selector: 'app-how-it-was-done-panel',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DisclosureRow],
  templateUrl: './how-it-was-done-panel.html',
  styleUrl: './how-it-was-done-panel.scss',
})
export class HowItWasDonePanel {
  readonly text = input.required<string>();
  /** 只用來組 `aria-controls` 的 id；前綴和證據列不同，同一項成果的兩列 id 才不會撞。 */
  readonly achievementId = input.required<string>();

  protected readonly panelId = computed(() => `how-it-was-done-${this.achievementId()}`);
}
