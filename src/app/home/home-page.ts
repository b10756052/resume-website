import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SITE_CONTENT } from '../content/site-content.token';
import { AboutSection } from './about-section/about-section';
import { ContactSection } from './contact-section/contact-section';
import { CredentialsSection } from './credentials-section/credentials-section';
import { ExperienceSection } from './experience-section/experience-section';
import { ProjectsSection } from './projects-section/projects-section';
import { ResumeHeader } from './resume-header/resume-header';
import { SkillsSection } from './skills-section/skills-section';
import { TopBar } from './top-bar/top-bar';

@Component({
  selector: 'app-home-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    TopBar,
    ResumeHeader,
    ExperienceSection,
    ProjectsSection,
    SkillsSection,
    CredentialsSection,
    AboutSection,
    ContactSection,
  ],
  template: `
    <app-top-bar [profile]="content.profile" [projects]="content.projects" />
    <main class="wrap">
      <app-resume-header [profile]="content.profile" />
      <app-experience-section [experiences]="content.experiences" />
      <app-projects-section [projects]="content.projects" />
      <app-skills-section [skills]="content.skills" />
      <app-credentials-section
        [certifications]="content.certifications"
        [education]="content.education"
      />
      <app-about-section
        [growthStory]="content.growthStory"
        [workingPrinciples]="content.workingPrinciples"
        [closing]="content.closing"
      />
      <app-contact-section [profile]="content.profile" />
    </main>
  `,
})
export class HomePage {
  protected readonly content = inject(SITE_CONTENT);
}
