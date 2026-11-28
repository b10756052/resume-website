import { InjectionToken } from '@angular/core';
import { SiteContent } from './content.model';
import { siteContent } from './site-content';

/** 頁面透過這個 token 取得內容；測試時換成假內容。 */
export const SITE_CONTENT = new InjectionToken<SiteContent>('SITE_CONTENT', {
  providedIn: 'root',
  factory: () => siteContent,
});
