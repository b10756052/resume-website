import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../app/app.routes';
import { SiteContent } from '../app/content/content.model';
import { SITE_CONTENT } from '../app/content/site-content.token';

/**
 * 路由層級渲染測試的共用入口：用真實路由表、注入指定的內容開啟路由，
 * 回傳路由渲染出的元素，讓測試只檢查使用者看得到的畫面。
 */
export async function openRoute(url: string, content: SiteContent): Promise<HTMLElement> {
  TestBed.configureTestingModule({
    providers: [provideRouter(routes), { provide: SITE_CONTENT, useValue: content }],
  });
  const harness = await RouterTestingHarness.create(url);
  const element = harness.routeNativeElement;
  if (!element) {
    throw new Error(`路由 ${url} 沒有渲染出元件`);
  }
  return element;
}

/** zoneless：點擊或輸入後，等變更偵測跑完再檢查畫面。互動測試在每次操作後呼叫。 */
export async function settle(): Promise<void> {
  await TestBed.inject(ApplicationRef).whenStable();
}
