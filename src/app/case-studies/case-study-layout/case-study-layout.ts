import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SITE_CONTENT } from '../../content/site-content.token';

/**
 * 案例研究頁共用的外框：sticky 頂欄（回到履歷、姓名）→ 頁面內容（紙片一張接一張）→ 頁尾回到履歷。
 * 頁面把自己的紙片放進來；紙片的樣式由各頁自己決定。
 */
@Component({
  selector: 'app-case-study-layout',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './case-study-layout.html',
  styleUrl: './case-study-layout.scss',
})
export class CaseStudyLayout {
  protected readonly profile = inject(SITE_CONTENT).profile;
}
