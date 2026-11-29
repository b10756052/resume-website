import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Profile } from '../../content/content.model';

@Component({
  selector: 'app-resume-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './resume-header.html',
  styleUrl: './resume-header.scss',
})
export class ResumeHeader {
  readonly profile = input.required<Profile>();

  protected readonly emailHref = computed(() => `mailto:${this.profile().email}`);
  protected readonly githubLabel = computed(() => `github.com/${this.profile().githubUsername}`);
  protected readonly githubHref = computed(
    () => `https://github.com/${this.profile().githubUsername}`,
  );
}
