import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE_CONTENT } from '../../content/site-content.token';

/**
 * 全站共用的浮動頂欄（設計稿 A 首頁的導覽）：離畫面四邊留空的圓角玻璃膠囊，
 * 左邊姓名（連回履歷）。
 * 頁面自己的東西放進來：有 `siteNavStart` 屬性的元素排在姓名左邊（案例研究頁的返回箭頭），
 * 預設插槽排在姓名之後（履歷頁的區塊導覽），
 * 有 `siteNavEnd` 屬性的元素排在最右邊（履歷頁手機的目錄按鈕）。
 */
@Component({
  selector: 'app-site-nav',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <div class="pill">
      <ng-content select="[siteNavStart]" />
      <!-- &ngsp; 保留中英文名之間的空格；窄螢幕只留中文名。 -->
      <a routerLink="/" class="me"
        >{{ profile.name }}<span class="en">&ngsp;{{ profile.englishName }}</span></a
      >
      <ng-content />
      <ng-content select="[siteNavEnd]" />
    </div>
  `,
  styleUrl: './site-nav.scss',
})
export class SiteNav {
  protected readonly profile = inject(SITE_CONTENT).profile;
}
