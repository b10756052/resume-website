import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import {
  FlowArrangement,
  FlowLane,
  FlowRow,
  FlowRowKind,
  FlowStep,
  PipelineFlow as PipelineFlowContent,
} from '../../../content/content.model';

interface GroupView {
  readonly label: string;
  readonly arrangement: FlowArrangement;
  /** 泳道數，給 CSS 排欄數。 */
  readonly laneCount: number;
  readonly lanes: readonly FlowLane[];
}

interface RowViewBase {
  /** 第一列以外的列，上方畫向下箭頭。 */
  readonly showArrow: boolean;
  readonly entryNote?: string;
}

/** 一列的顯示資料：單一步驟或一組，二選一（另一個欄位是 `never`，template 用 `@if` 分辨）。 */
type RowView =
  | (RowViewBase & { readonly step: FlowStep; readonly group?: never })
  | (RowViewBase & { readonly group: GroupView; readonly step?: never });

/**
 * pipeline 的流程圖：由上而下一列一列排，列與列之間畫向下箭頭；框起來的組裡，泳道同時跑或依序（依序時畫向右箭頭）。
 * 用 HTML 清單而不是 SVG：中文步驟名稱要能在手機寬度換行，讀屏也能照順序念。
 */
@Component({
  selector: 'app-pipeline-flow',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet],
  templateUrl: './pipeline-flow.html',
  styleUrl: './pipeline-flow.scss',
})
export class PipelineFlow {
  readonly flow = input.required<PipelineFlowContent>();

  protected readonly rows = computed<readonly RowView[]>(() =>
    this.flow().rows.map((row, index) =>
      this.toRowView(row, { showArrow: index > 0, entryNote: row.entryNote }),
    ),
  );

  private toRowView(row: FlowRow, base: RowViewBase): RowView {
    if (row.kind === FlowRowKind.Step) {
      return { ...base, step: row.step };
    }
    return {
      ...base,
      group: {
        label: row.label,
        arrangement: row.arrangement,
        laneCount: row.lanes.length,
        lanes: row.lanes,
      },
    };
  }
}
