import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Metric } from '../../content/content.model';

/**
 * 量測表（試做）：一張三欄小表「量測／優化前／優化後」，下面一行小字寫怎麼量的。
 * 看起來像量測紀錄而不是廣告數字；紙上不印，紙本照舊用一行的數字牌。
 */
@Component({
  selector: 'app-measure-table',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './measure-table.html',
  styleUrl: './measure-table.scss',
})
export class MeasureTable {
  readonly metrics = input.required<readonly Metric[]>();
  /** 量測條件與方式；沒有就不畫說明列。 */
  readonly caption = input<string>();
}
