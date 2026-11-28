import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../app.routes';

// 路由層級渲染測試的範本：用真實路由表開啟路由，再檢查使用者看得到的畫面。
describe('主頁路由', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes)],
    });
  });

  it('開啟 / 時顯示姓名標題', async () => {
    const harness = await RouterTestingHarness.create('/');

    const heading = harness.routeNativeElement?.querySelector('h1');

    expect(heading?.textContent?.trim()).toBe('蘇志傑 Jay Su');
  });
});
