import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Profile } from '../../content/content.model';
import { profileLinks } from '../../content/profile-links';

@Component({
  selector: 'app-resume-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './resume-header.html',
  styleUrl: './resume-header.scss',
})
export class ResumeHeader {
  readonly profile = input.required<Profile>();

  protected readonly links = computed(() => profileLinks(this.profile()));
}
