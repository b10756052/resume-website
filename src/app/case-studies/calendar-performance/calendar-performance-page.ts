import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CaseStudyFix, CaseStudyStage, FixScope } from '../../content/content.model';
import { SITE_CONTENT } from '../../content/site-content.token';
import { DisclosureRow } from '../../home/disclosure-row/disclosure-row';
import { PriceTag } from '../../shared/price-tag/price-tag';
import { ReflowDiagram } from './reflow-diagram/reflow-diagram';

interface FixView extends CaseStudyFix {
  readonly scopeLabel: string;
  /** 示意程式碼展開列的內容 id，給 `aria-controls` 指向；在頁面中不重複。 */
  readonly codePanelId: string;
}

/** 頁面中不重複的 id：卡片以標題當無障礙名稱，圖解以根因段的說明文字當描述。 */
interface StageView extends CaseStudyStage {
  readonly headingId: string;
  readonly diagramDescriptionId: string;
  readonly fixes: readonly FixView[];
}

/** 行事曆效能優化的案例研究頁：抬頭（結論、量測方式、方法論）→ 各階段一張卡 → 判斷。 */
@Component({
  selector: 'app-calendar-performance-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PriceTag, ReflowDiagram, DisclosureRow],
  templateUrl: './calendar-performance-page.html',
  styleUrl: './calendar-performance-page.scss',
})
export class CalendarPerformancePage {
  /** spec 要求區分「可控的修正」與「不可控的第三方」緩解；各自怎麼處理寫在文字裡，標籤保持簡短。 */
  private static readonly SCOPE_LABELS: Readonly<Record<FixScope, string>> = {
    [FixScope.Controllable]: '可控',
    [FixScope.ThirdParty]: '不可控・第三方',
  };

  private readonly content = inject(SITE_CONTENT);
  protected readonly caseStudy = this.content.calendarCaseStudy;
  protected readonly profile = this.content.profile;

  // 內容在建置時就固定，不會變動，建立元件時組好顯示用的標籤與 id 即可。
  protected readonly stages: readonly StageView[] = this.caseStudy.stages.map(
    (stage, stageIndex) => ({
      ...stage,
      headingId: `stage-${stageIndex}-heading`,
      diagramDescriptionId: `stage-${stageIndex}-diagram-description`,
      fixes: stage.fixes.map((fix, fixIndex) => this.toFixView(fix, `${stageIndex}-${fixIndex}`)),
    }),
  );

  private toFixView(fix: CaseStudyFix, position: string): FixView {
    return {
      ...fix,
      scopeLabel: CalendarPerformancePage.SCOPE_LABELS[fix.scope],
      codePanelId: `fix-code-${position}`,
    };
  }
}
