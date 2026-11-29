import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import {
  GrowthStage,
  Milestone,
  MilestoneKind,
  WorkingPrinciple,
} from '../../content/content.model';

/** 畫面用的里程碑：帶數字的里程碑多一個連到對應成果的錨點。 */
type MilestoneView = Milestone & { readonly href?: string };

interface StageView extends GrowthStage {
  readonly milestones: readonly MilestoneView[];
}

/** 關於我：成長歷程 → 工作方式 → 結尾。 */
@Component({
  selector: 'app-about-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './about-section.html',
  styleUrl: './about-section.scss',
})
export class AboutSection {
  readonly growthStory = input.required<readonly GrowthStage[]>();
  readonly workingPrinciples = input.required<readonly WorkingPrinciple[]>();
  readonly closing = input.required<string>();

  protected readonly stages = computed(() =>
    this.growthStory().map((stage) => this.toStageView(stage)),
  );

  private toStageView(stage: GrowthStage): StageView {
    return {
      ...stage,
      milestones: stage.milestones.map((milestone) => this.toMilestoneView(milestone)),
    };
  }

  // 工作經歷的成果列以成果 id 當錨點，帶數字的里程碑連過去，讀者可以接著看證據。
  private toMilestoneView(milestone: Milestone): MilestoneView {
    return milestone.kind === MilestoneKind.Metric
      ? { ...milestone, href: `#${milestone.achievementId}` }
      : milestone;
  }
}
