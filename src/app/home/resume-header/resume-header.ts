import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Experience, Profile } from '../../content/content.model';
import { profileLinks } from '../../content/profile-links';

@Component({
  selector: 'app-resume-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './resume-header.html',
  styleUrl: './resume-header.scss',
})
export class ResumeHeader {
  readonly profile = input.required<Profile>();
  /** 只用來算定位句的年資。 */
  readonly experiences = input.required<readonly Experience[]>();

  protected readonly links = computed(() => profileLinks(this.profile()));

  protected readonly positioning = computed(() =>
    this.profile().positioning(this.careerYears(this.experiences(), new Date())),
  );

  // 從最早一段工作經歷的開始月份算到今天，滿 12 個月才算一年。
  private careerYears(experiences: readonly Experience[], today: Date): number {
    const startMonths = experiences.map((experience) => experience.startMonth).sort();
    const [year, month] = startMonths[0].split('-').map(Number);
    const months = today.getFullYear() * 12 + today.getMonth() + 1 - (year * 12 + month);
    return Math.floor(months / 12);
  }
}
