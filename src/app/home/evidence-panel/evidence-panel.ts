import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { Evidence } from '../../content/content.model';

/** 成果卡下緣的「證據」展開列：預設收合，每項成果各自記住展開狀態。 */
@Component({
  selector: 'app-evidence-panel',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './evidence-panel.html',
  styleUrl: './evidence-panel.scss',
})
export class EvidencePanel {
  readonly evidence = input.required<Evidence>();
  /** 只用來組 `aria-controls` 的 id；亮點排序在全部成果中不重複，id 才不會撞。 */
  readonly highlightRank = input.required<number>();

  protected readonly expanded = signal(false);
  protected readonly panelId = computed(() => `evidence-${this.highlightRank()}`);

  protected toggle(): void {
    this.expanded.update((expanded) => !expanded);
  }
}
