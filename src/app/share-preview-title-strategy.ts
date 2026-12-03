import { inject, Injectable } from '@angular/core';
import { Meta, MetaDefinition, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { SITE_CONTENT } from './content/site-content.token';

/** 預覽卡的類型（og:type）：主頁是網站，案例研究是文章。 */
export enum ShareType {
  Website = 'website',
  Article = 'article',
}

/** 路由設定裡給連結預覽用的欄位：`description` 放在 `resolve`（取自內容），`shareType` 放在 `data`。 */
interface SharePreviewData {
  readonly description: string;
  readonly shareType: ShareType;
}

/** 全站共用的預覽縮圖（1200×630），放在 public/。 */
const SHARE_IMAGE = 'og-image.png';

/**
 * 路由切換後更新分頁標題，也更新連結預覽的 meta 標籤；兩者都來自路由設定（`title`、`resolve`、`data`），
 * SSG 預先產生的 HTML 裡就會有。
 */
@Injectable()
export class SharePreviewTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly siteUrl = inject(SITE_CONTENT).profile.siteUrl;

  override updateTitle(snapshot: RouterStateSnapshot): void {
    const title = this.buildTitle(snapshot);
    if (title !== undefined) {
      this.title.setTitle(title);
    }
    const route = deepestRoute(snapshot);
    const tags = [...this.previewTags(route), ...this.absoluteUrlTags(route)];
    tags.forEach((tag) => this.meta.updateTag(tag));
  }

  private previewTags(route: ActivatedRouteSnapshot): MetaDefinition[] {
    const { description, shareType } = route.data as SharePreviewData;
    return [
      { name: 'description', content: description },
      { property: 'og:title', content: this.title.getTitle() },
      { property: 'og:description', content: description },
      { property: 'og:type', content: shareType },
      { name: 'twitter:card', content: 'summary_large_image' },
    ];
  }

  private absoluteUrlTags(route: ActivatedRouteSnapshot): MetaDefinition[] {
    // 預覽卡的網址與縮圖要絕對網址；沒有網站網址就組不出來，寧可不放也不放相對網址。
    if (!this.siteUrl) {
      return [];
    }
    // 每段後面都補斜線：頁面是資料夾裡的 index.html，GitHub Pages 會把沒有結尾斜線的網址轉址。
    const path = route.pathFromRoot
      .flatMap((segment) => segment.url.map((part) => `${part.path}/`))
      .join('');
    return [
      { property: 'og:url', content: new URL(path, this.siteUrl).href },
      { property: 'og:image', content: new URL(SHARE_IMAGE, this.siteUrl).href },
    ];
  }
}

function deepestRoute(snapshot: RouterStateSnapshot): ActivatedRouteSnapshot {
  let route = snapshot.root;
  while (route.firstChild) {
    route = route.firstChild;
  }
  return route;
}
