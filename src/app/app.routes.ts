import { inject } from '@angular/core';
import { Routes } from '@angular/router';
import { AgentWorkflowPage } from './case-studies/agent-workflow/agent-workflow-page';
import { CalendarPerformancePage } from './case-studies/calendar-performance/calendar-performance-page';
import { ReleasePipelinePage } from './case-studies/release-pipeline/release-pipeline-page';
import { CaseStudyPath, SiteContent } from './content/content.model';
import { SITE_CONTENT } from './content/site-content.token';
import { HomePage } from './home/home-page';

// 主頁沿用 index.html 的標題；案例研究的分頁標題帶上頁名與姓名，分享或加書籤時認得出是哪一頁。
function caseStudyTitle(pickTitle: (content: SiteContent) => string): () => string {
  return () => {
    const content = inject(SITE_CONTENT);
    const { name, englishName } = content.profile;
    return `${pickTitle(content)}｜案例研究｜${name} ${englishName}`;
  };
}

export const routes: Routes = [
  { path: '', component: HomePage },
  {
    path: CaseStudyPath.CalendarPerformance,
    component: CalendarPerformancePage,
    title: caseStudyTitle((content) => content.calendarCaseStudy.title),
  },
  {
    path: CaseStudyPath.AgentWorkflow,
    component: AgentWorkflowPage,
    title: caseStudyTitle((content) => content.agentWorkflowCaseStudy.title),
  },
  {
    path: CaseStudyPath.ReleasePipeline,
    component: ReleasePipelinePage,
    title: caseStudyTitle((content) => content.releasePipelineCaseStudy.title),
  },
];
