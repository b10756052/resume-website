import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  signal,
  viewChildren,
} from '@angular/core';
import { WorkflowGate } from '../../content/content.model';
import { SITE_CONTENT } from '../../content/site-content.token';
import { CaseStudyLayout } from '../case-study-layout/case-study-layout';

/** 頁面中不重複的 id：關卡 tab 與面板互相指向（`aria-controls`、`aria-labelledby`）。 */
interface GateView extends WorkflowGate {
  readonly index: number;
  /** 關卡的序號，從 1 開始。 */
  readonly number: number;
  readonly tabId: string;
  readonly panelId: string;
}

/**
 * Agent 工作流的案例研究頁：抬頭（標題、結論）→ 六道關卡的設計導覽（tabs，一次看一道）→ 實戰紀錄 →
 * 持續優化 → 本站附註。
 */
@Component({
  selector: 'app-agent-workflow-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CaseStudyLayout],
  templateUrl: './agent-workflow-page.html',
  styleUrl: './agent-workflow-page.scss',
})
export class AgentWorkflowPage {
  protected readonly caseStudy = inject(SITE_CONTENT).agentWorkflowCaseStudy;

  // 內容在建置時就固定，建立元件時組好序號與 id 即可。
  private readonly gates: readonly GateView[] = this.caseStudy.gates.map((gate, index) => ({
    ...gate,
    index,
    number: index + 1,
    tabId: `gate-tab-${index}`,
    panelId: `gate-panel-${index}`,
  }));

  protected readonly selectedIndex = signal(0);
  /**
   * 預先產生的 HTML 沒有 JavaScript，六道關卡的面板都要讀得到；瀏覽器畫完第一次後才切成一次看一道。
   */
  protected readonly interactive = signal(false);
  /** 只有選取的 tab 在 Tab 鍵順序裡，其他用方向鍵移過去（WAI-ARIA tabs 的慣例）。 */
  protected readonly gateViews = computed(() =>
    this.gates.map((gate) => {
      const selected = gate.index === this.selectedIndex();
      return {
        ...gate,
        selected,
        tabIndex: selected ? 0 : -1,
        panelHidden: this.interactive() && !selected,
      };
    }),
  );
  private readonly gateTabs = viewChildren<ElementRef<HTMLButtonElement>>('gateTab');

  constructor() {
    afterNextRender(() => this.interactive.set(true));
  }

  /** 方向鍵到頭尾時循環（WAI-ARIA tabs 的慣例）。 */
  protected selectNext(event: Event): void {
    this.selectByKey(event, (this.selectedIndex() + 1) % this.gates.length);
  }

  protected selectPrevious(event: Event): void {
    this.selectByKey(event, (this.selectedIndex() - 1 + this.gates.length) % this.gates.length);
  }

  protected selectFirst(event: Event): void {
    this.selectByKey(event, 0);
  }

  protected selectLast(event: Event): void {
    this.selectByKey(event, this.gates.length - 1);
  }

  /** 方向鍵與 Home／End 原本會捲動頁面，在關卡列上改成移動選取，焦點跟著移過去。 */
  private selectByKey(event: Event, index: number): void {
    event.preventDefault();
    this.selectedIndex.set(index);
    this.gateTabs()[index].nativeElement.focus();
  }
}
