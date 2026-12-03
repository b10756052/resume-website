import {
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  signal,
  viewChildren,
} from '@angular/core';
import { CaseStudyFix, CaseStudyStage, FixScope } from '../../content/content.model';
import { SITE_CONTENT } from '../../content/site-content.token';
import { DisclosureRow } from '../../shared/disclosure-row/disclosure-row';
import { PriceTag } from '../../shared/price-tag/price-tag';
import { CaseStudyLayout } from '../case-study-layout/case-study-layout';
import { CalendarDemo } from './demo/calendar-demo';
import { ReflowDiagram } from './reflow-diagram/reflow-diagram';

interface FixView extends CaseStudyFix {
  readonly scopeLabel: string;
  /** 示意程式碼展開列的內容 id，給 `aria-controls` 指向；在頁面中不重複。 */
  readonly codePanelId: string;
}

/** 抬頭下方的兩個 tab：讀案例研究，或親手試試優化前後的 Demo。 */
enum CaseStudyTab {
  Read = 'read',
  Demo = 'demo',
}

interface TabDefinition {
  readonly id: CaseStudyTab;
  readonly label: string;
  readonly tabId: string;
  readonly panelId: string;
}

/** 頁面中不重複的 id：卡片以標題當無障礙名稱，圖解以根因段的說明文字當描述。 */
interface StageView extends CaseStudyStage {
  readonly headingId: string;
  readonly diagramDescriptionId: string;
  readonly fixes: readonly FixView[];
}

/** 行事曆效能優化的案例研究頁：抬頭（結論、方法論）→ tab：案例研究（各階段一張卡 → 判斷）／親手試試（Demo）。 */
@Component({
  selector: 'app-calendar-performance-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CaseStudyLayout, PriceTag, ReflowDiagram, DisclosureRow, CalendarDemo],
  templateUrl: './calendar-performance-page.html',
  styleUrl: './calendar-performance-page.scss',
})
export class CalendarPerformancePage {
  /** 區分「可控的修正」與「不可控的第三方」緩解；各自怎麼處理寫在文字裡，標籤保持簡短。 */
  private static readonly SCOPE_LABELS: Readonly<Record<FixScope, string>> = {
    [FixScope.Controllable]: '可控',
    [FixScope.ThirdParty]: '不可控・第三方',
  };

  protected readonly caseStudy = inject(SITE_CONTENT).calendarCaseStudy;

  /** tab 的順序：先讀文章、再親手試試。 */
  private static readonly TABS: readonly TabDefinition[] = [
    { id: CaseStudyTab.Read, label: '案例研究', tabId: 'tab-read', panelId: 'panel-read' },
    { id: CaseStudyTab.Demo, label: '親手試試', tabId: 'tab-demo', panelId: 'panel-demo' },
  ];
  protected readonly readTab = CalendarPerformancePage.TABS[0];
  protected readonly demoTab = CalendarPerformancePage.TABS[1];
  protected readonly activeTab = signal(CaseStudyTab.Read);
  protected readonly isDemoActive = computed(() => this.activeTab() === CaseStudyTab.Demo);
  /** 只有選取的 tab 在 Tab 鍵順序裡，另一個用方向鍵切過去（WAI-ARIA tabs 的慣例）。 */
  protected readonly tabViews = computed(() =>
    CalendarPerformancePage.TABS.map((tab) => {
      const selected = tab.id === this.activeTab();
      return { ...tab, selected, tabIndex: selected ? 0 : -1 };
    }),
  );
  private readonly tabButtons = viewChildren<ElementRef<HTMLButtonElement>>('tabButton');

  // 內容在建置時就固定，不會變動，建立元件時組好顯示用的標籤與 id 即可。
  protected readonly stages: readonly StageView[] = this.caseStudy.stages.map(
    (stage, stageIndex) => ({
      ...stage,
      headingId: `stage-${stageIndex}-heading`,
      diagramDescriptionId: `stage-${stageIndex}-diagram-description`,
      fixes: stage.fixes.map((fix, fixIndex) => this.toFixView(fix, `${stageIndex}-${fixIndex}`)),
    }),
  );

  /** 方向鍵原本會捲動頁面；只有兩個 tab，左右都是切到另一個，焦點跟著移過去。 */
  protected selectOtherTab(event: Event): void {
    event.preventDefault();
    const next = this.isDemoActive() ? CaseStudyTab.Read : CaseStudyTab.Demo;
    this.activeTab.set(next);
    const index = CalendarPerformancePage.TABS.findIndex((tab) => tab.id === next);
    this.tabButtons()[index].nativeElement.focus();
  }

  private toFixView(fix: CaseStudyFix, position: string): FixView {
    return {
      ...fix,
      scopeLabel: CalendarPerformancePage.SCOPE_LABELS[fix.scope],
      codePanelId: `fix-code-${position}`,
    };
  }
}
