import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SiteFooter } from '../../shared/site-footer/site-footer';
import { SiteNav } from '../../shared/site-nav/site-nav';

/**
 * 案例研究頁共用的外框：全站的浮動導覽膠囊（姓名左邊多一顆返回箭頭）→ 頁面內容（卡片一張接一張）→ 頁尾回到履歷 → 全站的版權小字。
 * 頁面把自己的卡片放進來；卡片的樣式由各頁自己決定。
 */
@Component({
  selector: 'app-case-study-layout',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SiteNav, SiteFooter],
  templateUrl: './case-study-layout.html',
  styleUrl: './case-study-layout.scss',
})
export class CaseStudyLayout {
  private readonly document = inject(DOCUMENT);

  // 從本站（<base href> 底下）的頁面點進來時回上一頁；同網域的其他網站不算，瀏覽器會還原原本捲到的段落；直接打開網址時照連結回履歷。
  protected goBack(event: MouseEvent): void {
    if (!this.document.referrer.startsWith(this.document.baseURI)) {
      return;
    }
    event.preventDefault();
    this.document.defaultView?.history.back();
  }
}
