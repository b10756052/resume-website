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
import { PipelinePractice, PipelineWalkthrough } from '../../content/content.model';
import { SITE_CONTENT } from '../../content/site-content.token';
import { DisclosureRow } from '../../shared/disclosure-row/disclosure-row';
import { PriceTag } from '../../shared/price-tag/price-tag';
import { CaseStudyLayout } from '../case-study-layout/case-study-layout';
import { PipelineFlow } from './pipeline-flow/pipeline-flow';

interface PracticeView extends PipelinePractice {
  /** 示意 YAML 展開列的內容 id，給 `aria-controls` 指向。 */
  readonly codePanelId: string;
}

/** 頁面中不重複的 id：tab 與面板互相指向（`aria-controls`、`aria-labelledby`）。 */
interface PipelineView extends PipelineWalkthrough {
  readonly index: number;
  readonly tabId: string;
  readonly panelId: string;
  readonly practices: readonly PracticeView[];
}

/** 共用套件發版與 hotfix 自動化的案例研究頁：抬頭（結論、規模、標價籤）→ 每條 pipeline 一個 tab → 判斷。 */
@Component({
  selector: 'app-release-pipeline-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CaseStudyLayout, PriceTag, PipelineFlow, DisclosureRow],
  templateUrl: './release-pipeline-page.html',
  styleUrl: './release-pipeline-page.scss',
})
export class ReleasePipelinePage {
  protected readonly caseStudy = inject(SITE_CONTENT).releasePipelineCaseStudy;

  // 內容在建置時就固定，建立元件時組好 id 即可。
  private readonly pipelines: readonly PipelineView[] = this.caseStudy.pipelines.map(
    (pipeline, index) => ({
      ...pipeline,
      index,
      tabId: `pipeline-tab-${index}`,
      panelId: `pipeline-panel-${index}`,
      practices: pipeline.practices.map((practice, practiceIndex) => ({
        ...practice,
        codePanelId: `practice-code-${index}-${practiceIndex}`,
      })),
    }),
  );

  protected readonly selectedIndex = signal(0);
  /** 預先產生的 HTML 沒有 JavaScript，每條 pipeline 都要讀得到；瀏覽器畫完第一次後才切成一次看一條。 */
  protected readonly interactive = signal(false);
  /** 只有選取的 tab 在 Tab 鍵順序裡，其他用方向鍵移過去（WAI-ARIA tabs 的慣例）。 */
  protected readonly pipelineViews = computed(() =>
    this.pipelines.map((pipeline) => {
      const selected = pipeline.index === this.selectedIndex();
      return {
        ...pipeline,
        selected,
        tabIndex: selected ? 0 : -1,
        panelHidden: this.interactive() && !selected,
      };
    }),
  );
  private readonly tabButtons = viewChildren<ElementRef<HTMLButtonElement>>('tabButton');

  constructor() {
    afterNextRender(() => this.interactive.set(true));
  }

  /** 方向鍵到頭尾時循環（WAI-ARIA tabs 的慣例）；鍵盤行為和 Agent 頁的關卡列一致（ADR 0002）。 */
  protected selectNext(event: Event): void {
    this.selectByKey(event, (this.selectedIndex() + 1) % this.pipelines.length);
  }

  protected selectPrevious(event: Event): void {
    this.selectByKey(
      event,
      (this.selectedIndex() - 1 + this.pipelines.length) % this.pipelines.length,
    );
  }

  protected selectFirst(event: Event): void {
    this.selectByKey(event, 0);
  }

  protected selectLast(event: Event): void {
    this.selectByKey(event, this.pipelines.length - 1);
  }

  /** 方向鍵與 Home／End 原本會捲動頁面，在 tab 列上改成移動選取，焦點跟著移過去。 */
  private selectByKey(event: Event, index: number): void {
    event.preventDefault();
    this.selectedIndex.set(index);
    this.tabButtons()[index].nativeElement.focus();
  }
}
