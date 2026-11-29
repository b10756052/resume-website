import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SITE_CONTENT } from '../content/site-content.token';
import { CredentialsSection } from './credentials-section/credentials-section';
import { ExperienceSection } from './experience-section/experience-section';
import { ProjectsSection } from './projects-section/projects-section';
import { ResumeHeader } from './resume-header/resume-header';
import { SkillsSection } from './skills-section/skills-section';

@Component({
  selector: 'app-home-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ResumeHeader, ExperienceSection, ProjectsSection, SkillsSection, CredentialsSection],
  template: `
    <main class="wrap">
      <app-resume-header [profile]="content.profile" />
      <app-experience-section [experiences]="content.experiences" />
      <app-projects-section [projects]="content.projects" />
      <app-skills-section [skills]="content.skills" />
      <app-credentials-section
        [certifications]="content.certifications"
        [education]="content.education"
      />
    </main>
  `,
})
export class HomePage {
  protected readonly content = inject(SITE_CONTENT);
}
