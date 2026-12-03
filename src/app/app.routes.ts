import { EnvironmentProviders, inject, Provider } from '@angular/core';
import { provideRouter, Routes, TitleStrategy } from '@angular/router';
import { CaseStudyPath, SiteContent } from './content/content.model';
import { SITE_CONTENT } from './content/site-content.token';
import { HomePage } from './home/home-page';
import { NotFoundPage } from './not-found/not-found-page';
import { SharePreviewTitleStrategy, ShareType } from './share-preview-title-strategy';

// 主頁標題和 index.html 的一致；寫在路由上，從案例研究回到主頁時分頁標題與預覽卡才會換回來。
function homeTitle(): string {
  const { name, englishName, title } = inject(SITE_CONTENT).profile;
  return `${name} ${englishName}｜${title}`;
}

// 案例研究的分頁標題帶上頁名與姓名，分享或加書籤時認得出是哪一頁。
function caseStudyTitle(pickTitle: (content: SiteContent) => string): () => string {
  return () => {
    const content = inject(SITE_CONTENT);
    const { name, englishName } = content.profile;
    return `${pickTitle(content)}｜案例研究｜${name} ${englishName}`;
  };
}

function notFoundTitle(): string {
  const { name, englishName } = inject(SITE_CONTENT).profile;
  return `找不到這一頁｜${name} ${englishName}`;
}

function fromContent(pick: (content: SiteContent) => string): () => string {
  return () => pick(inject(SITE_CONTENT));
}

export const routes: Routes = [
  {
    path: '',
    component: HomePage,
    title: homeTitle,
    resolve: { description: fromContent((content) => content.profile.description) },
    data: { shareType: ShareType.Website },
  },
  {
    path: CaseStudyPath.CalendarPerformance,
    loadComponent: () =>
      import('./case-studies/calendar-performance/calendar-performance-page').then(
        (m) => m.CalendarPerformancePage,
      ),
    title: caseStudyTitle((content) => content.calendarCaseStudy.title),
    resolve: { description: fromContent((content) => content.calendarCaseStudy.description) },
    data: { shareType: ShareType.Article },
  },
  {
    path: CaseStudyPath.AgentWorkflow,
    loadComponent: () =>
      import('./case-studies/agent-workflow/agent-workflow-page').then((m) => m.AgentWorkflowPage),
    title: caseStudyTitle((content) => content.agentWorkflowCaseStudy.title),
    resolve: { description: fromContent((content) => content.agentWorkflowCaseStudy.description) },
    data: { shareType: ShareType.Article },
  },
  {
    path: CaseStudyPath.ReleasePipeline,
    loadComponent: () =>
      import('./case-studies/release-pipeline/release-pipeline-page').then(
        (m) => m.ReleasePipelinePage,
      ),
    title: caseStudyTitle((content) => content.releasePipelineCaseStudy.title),
    resolve: {
      description: fromContent((content) => content.releasePipelineCaseStudy.description),
    },
    data: { shareType: ShareType.Article },
  },
  // 打錯或過期的網址都導到 /404：有固定網址 SSG 才會預先產生，build 後再複製成 GitHub Pages 用的 404.html。
  {
    path: '404',
    component: NotFoundPage,
    title: notFoundTitle,
    resolve: { description: fromContent((content) => content.profile.description) },
    data: { shareType: ShareType.Website },
  },
  { path: '**', redirectTo: '404' },
];

/** 網站與路由測試共用的路由設定：路由表，加上依路由更新分頁標題與連結預覽的策略。 */
export function provideAppRouter(): (Provider | EnvironmentProviders)[] {
  return [provideRouter(routes), { provide: TitleStrategy, useClass: SharePreviewTitleStrategy }];
}
