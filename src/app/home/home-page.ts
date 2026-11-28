import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SITE_CONTENT } from '../content/site-content.token';
import { ResumeHeader } from './resume-header/resume-header';

@Component({
  selector: 'app-home-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ResumeHeader],
  template: `
    <main class="wrap">
      <app-resume-header [profile]="content.profile" />
    </main>
  `,
})
export class HomePage {
  protected readonly content = inject(SITE_CONTENT);
}
