import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Metric } from '../../content/content.model';

/** 標價籤（DESIGN.md Signature）：一組優化前 → 優化後的數字與幅度；成果卡與案例研究共用。 */
@Component({
  selector: 'app-price-tag',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './price-tag.html',
  styleUrl: './price-tag.scss',
  host: { class: 'price-tag' },
})
export class PriceTag {
  readonly metric = input.required<Metric>();
}
