import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Achievement, AchievementKind, Experience } from '../../content/content.model';
import { PriceTag } from '../../shared/price-tag/price-tag';
import { EvidencePanel } from '../evidence-panel/evidence-panel';
import { HowItWasDonePanel } from '../how-it-was-done-panel/how-it-was-done-panel';

/** 畫面用的工作經歷：成果已依亮點排序，期間已組成顯示文字。 */
interface ExperienceView extends Experience {
  readonly periodLabel: string;
}

@Component({
  selector: 'app-experience-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [EvidencePanel, HowItWasDonePanel, PriceTag],
  templateUrl: './experience-section.html',
  styleUrl: './experience-section.scss',
})
export class ExperienceSection {
  readonly experiences = input.required<readonly Experience[]>();

  /** template 依成果種類決定要不要顯示標價籤與證據。 */
  protected readonly AchievementKind = AchievementKind;

  protected readonly experienceViews = computed(() =>
    this.sortByNewest(this.experiences()).map((experience) => this.toView(experience)),
  );

  private toView(experience: Experience): ExperienceView {
    return {
      ...experience,
      periodLabel: this.periodLabel(experience),
      achievements: this.sortByHighlightRank(experience.achievements),
    };
  }

  // 依期間由新到舊：工作經歷不重疊，比開始月份即可（`YYYY-MM` 字串可直接比較）。
  private sortByNewest(experiences: readonly Experience[]): Experience[] {
    return [...experiences].sort((a, b) => b.startMonth.localeCompare(a.startMonth));
  }

  // 顯示順序由明確的亮點排序值決定，不依資料的陣列順序。
  private sortByHighlightRank(achievements: readonly Achievement[]): Achievement[] {
    return [...achievements].sort((a, b) => a.highlightRank - b.highlightRank);
  }

  // 未結束的工作顯示「至今」，不寫死年資。
  private periodLabel(experience: Experience): string {
    return `${experience.startMonth} — ${experience.endMonth ?? '至今'}`;
  }
}
