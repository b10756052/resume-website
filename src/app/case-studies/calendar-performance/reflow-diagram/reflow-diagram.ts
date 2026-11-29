import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { ReflowDiagramContent, ReflowStep } from '../../../content/content.model';

interface StepView extends ReflowStep {
  readonly number: number;
  /** 步驟方塊在 SVG 裡的位置。 */
  readonly transform: string;
}

/**
 * 強制 reflow 的圖解：三個步驟由上而下排成直欄，第三步用虛線箭頭繞回第一步表示重複。
 * 文字說明由使用端放在圖旁的段落裡（`descriptionId` 指向它）。
 * 直欄讓手機寬度下的字也看得清楚；顏色只用全站色彩變數，列印時也是墨色線條（ticket 09 決定）。
 */
@Component({
  selector: 'app-reflow-diagram',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './reflow-diagram.html',
  styleUrl: './reflow-diagram.scss',
})
export class ReflowDiagram {
  /** 相鄰步驟方塊的垂直間距（SVG 單位），要和 template 裡箭頭與循環線的座標一起改。 */
  private static readonly STEP_PITCH = 130;

  readonly diagram = input.required<ReflowDiagramContent>();
  /** 頁面上圖解說明文字的 id；說明併在使用端的段落裡，這裡只負責讓讀屏連得到。 */
  readonly descriptionId = input.required<string>();

  protected readonly steps = computed<readonly StepView[]>(() =>
    this.diagram().steps.map((step, index) => ({
      ...step,
      number: index + 1,
      transform: `translate(0 ${index * ReflowDiagram.STEP_PITCH})`,
    })),
  );
}
