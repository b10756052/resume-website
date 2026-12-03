import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CaseStudyLayout } from '../case-studies/case-study-layout/case-study-layout';

/** 網址對不上任何頁面時顯示；沿用案例研究頁的外框，頂欄與頁尾都有回到履歷。 */
@Component({
  selector: 'app-not-found-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CaseStudyLayout],
  templateUrl: './not-found-page.html',
  styleUrl: './not-found-page.scss',
})
export class NotFoundPage {}
