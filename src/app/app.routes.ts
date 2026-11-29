import { inject } from '@angular/core';
import { Routes } from '@angular/router';
import { CalendarPerformancePage } from './case-studies/calendar-performance/calendar-performance-page';
import { CaseStudyPath } from './content/content.model';
import { SITE_CONTENT } from './content/site-content.token';
import { HomePage } from './home/home-page';

// 主頁沿用 index.html 的標題；案例研究的分頁標題帶上頁名與姓名，分享或加書籤時認得出是哪一頁。
function calendarCaseStudyTitle(): string {
  const { calendarCaseStudy, profile } = inject(SITE_CONTENT);
  return `${calendarCaseStudy.title}｜案例研究｜${profile.name} ${profile.englishName}`;
}

export const routes: Routes = [
  { path: '', component: HomePage },
  {
    path: CaseStudyPath.CalendarPerformance,
    component: CalendarPerformancePage,
    title: calendarCaseStudyTitle,
  },
];
