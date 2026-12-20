import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Achievement, AchievementKind, Experience, Talk } from '../../content/content.model';
import { PriceTag } from '../../shared/price-tag/price-tag';
import { HowItWasDonePanel } from '../how-it-was-done-panel/how-it-was-done-panel';

/** 畫面用的演講：標題已帶上備註。 */
type TalkView = Talk & { readonly heading: string };

/** 畫面用的成果：摘要已依換行拆成段落，演講標題已組好。 */
type AchievementView = Achievement & {
  readonly summaryLines: readonly string[];
  readonly talkViews: readonly TalkView[];
};

/** 畫面用的工作經歷：成果已依亮點排序，期間已組成顯示文字。 */
interface ExperienceView extends Omit<Experience, 'achievements'> {
  readonly periodLabel: string;
  readonly achievements: readonly AchievementView[];
}

@Component({
  selector: 'app-experience-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [HowItWasDonePanel, PriceTag],
  templateUrl: './experience-section.html',
  styleUrl: './experience-section.scss',
})
export class ExperienceSection {
  readonly experiences = input.required<readonly Experience[]>();

  /** template 依成果種類決定要不要顯示標價籤。 */
  protected readonly AchievementKind = AchievementKind;

  protected readonly experienceViews = computed(() =>
    this.sortByNewest(this.experiences()).map((experience) => this.toView(experience)),
  );

  private toView(experience: Experience): ExperienceView {
    return {
      ...experience,
      periodLabel: this.periodLabel(experience),
      achievements: this.sortByHighlightRank(experience.achievements).map((achievement) =>
        this.toAchievementView(achievement),
      ),
    };
  }

  // 一張卡講兩種情境時，摘要用換行分開，畫面上各自成段。
  private toAchievementView(achievement: Achievement): AchievementView {
    return {
      ...achievement,
      summaryLines: achievement.summary.split('\n').filter((line) => line !== ''),
      talkViews: (achievement.talks ?? []).map((talk) => this.toTalkView(talk)),
    };
  }

  // 備註用全形括號緊接在標題後面，中間不留空白。
  private toTalkView(talk: Talk): TalkView {
    return { ...talk, heading: talk.note ? `${talk.title}（${talk.note}）` : talk.title };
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
