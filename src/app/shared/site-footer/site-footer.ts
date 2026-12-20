import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SITE_CONTENT } from '../../content/site-content.token';

/**
 * 全站共用的頁尾：頁面最底一行小字版權。履歷與案例研究頁都放在 <main> 之後；紙上不印。
 */
@Component({
  selector: 'app-site-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="wrap">
      <p>© 2026 {{ profile.name }}&ngsp;{{ profile.englishName }}</p>
    </footer>
  `,
  styleUrl: './site-footer.scss',
})
export class SiteFooter {
  protected readonly profile = inject(SITE_CONTENT).profile;
}
