import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SITE_CONTENT } from '../../content/site-content.token';
import { CaseStudyLayout } from '../case-study-layout/case-study-layout';

/**
 * Agent 工作流的案例研究頁：抬頭（結論、關卡流程概覽）→ 六道關卡 → 實戰紀錄 → 規則從失敗中長出來 →
 * 研究後的轉化 → 本站附註。關卡的三段內容直接寫在頁面上，沒有 JavaScript 時也讀得到。
 */
@Component({
  selector: 'app-agent-workflow-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CaseStudyLayout],
  templateUrl: './agent-workflow-page.html',
  styleUrl: './agent-workflow-page.scss',
})
export class AgentWorkflowPage {
  protected readonly caseStudy = inject(SITE_CONTENT).agentWorkflowCaseStudy;
}
