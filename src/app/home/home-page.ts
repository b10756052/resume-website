import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SITE_CONTENT } from '../content/site-content.token';
import { SiteFooter } from '../shared/site-footer/site-footer';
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
    SiteFooter,
  ],
  template: `
    <app-top-bar [projects]="content.projects" />
    <main class="wrap">
      <app-resume-header [profile]="content.profile" [experiences]="content.experiences" />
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
      />
      <app-contact-section [profile]="content.profile" />
    </main>
    <app-site-footer />
  `,
})
export class HomePage {
  protected readonly content = inject(SITE_CONTENT);
}
