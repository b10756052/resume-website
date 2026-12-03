import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { CaseStudyPath, SiteContent } from './content/content.model';
import { fakeSiteContent } from '../testing/fake-site-content';
import { openRoute } from '../testing/open-route';

// 網址貼到 LinkedIn、Line、Slack 時，預覽卡讀的是 head 裡的 meta；每頁要有自己的摘要。
describe('連結預覽的 meta 標籤', () => {
  it('主頁的 description 是履歷的摘要', async () => {
    await openRoute('/', fakeSiteContent());

    expect(metaContent('name', 'description')).toBe('測試履歷的摘要。');
  });

  it('案例研究頁的 description 是這篇案例研究的摘要', async () => {
    await openRoute(`/${CaseStudyPath.CalendarPerformance}`, fakeSiteContent());

    expect(metaContent('name', 'description')).toBe('測試行事曆案例的摘要。');
  });

  it('切換到另一篇案例研究後，description 換成那一篇的摘要', async () => {
    await openRoute(`/${CaseStudyPath.CalendarPerformance}`, fakeSiteContent());

    await TestBed.inject(Router).navigateByUrl(`/${CaseStudyPath.AgentWorkflow}`);

    expect(metaContent('name', 'description')).toBe('測試工作流案例的摘要。');
  });

  // 預覽卡的網址與縮圖要絕對網址，爬蟲不會用頁面的 base href 補全；
  // 頁面是資料夾裡的 index.html，GitHub Pages 會把沒有結尾斜線的網址轉址，所以 og:url 帶斜線。
  it('案例研究頁有預覽卡的 OG 與 Twitter 標籤，網址與縮圖以網站網址為基準', async () => {
    await openRoute(
      `/${CaseStudyPath.CalendarPerformance}`,
      withSiteUrl('https://ming.example.com/'),
    );

    expect(metaContent('property', 'og:title')).toBe('測試案例研究｜案例研究｜王小明 Ming Wang');
    expect(metaContent('property', 'og:description')).toBe('測試行事曆案例的摘要。');
    expect(metaContent('property', 'og:type')).toBe('article');
    expect(metaContent('property', 'og:url')).toBe(
      'https://ming.example.com/case-studies/calendar-performance/',
    );
    expect(metaContent('property', 'og:image')).toBe('https://ming.example.com/og-image.png');
    expect(metaContent('name', 'twitter:card')).toBe('summary_large_image');
  });

  it('從案例研究回到主頁後，預覽卡換回主頁：標題是姓名加職稱，網址是網站網址', async () => {
    await openRoute(
      `/${CaseStudyPath.CalendarPerformance}`,
      withSiteUrl('https://ming.example.com/'),
    );

    await TestBed.inject(Router).navigateByUrl('/');

    expect(TestBed.inject(Title).getTitle()).toBe('王小明 Ming Wang｜測試用前端工程師');
    expect(metaContent('property', 'og:title')).toBe('王小明 Ming Wang｜測試用前端工程師');
    expect(metaContent('property', 'og:type')).toBe('website');
    expect(metaContent('property', 'og:url')).toBe('https://ming.example.com/');
  });
});

function withSiteUrl(siteUrl: string): SiteContent {
  const content = fakeSiteContent();
  return { ...content, profile: { ...content.profile, siteUrl } };
}

function metaContent(attribute: 'name' | 'property', key: string): string | null {
  return (
    document.head.querySelector(`meta[${attribute}="${key}"]`)?.getAttribute('content') ?? null
  );
}
