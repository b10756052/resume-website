import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Project } from '../../content/content.model';

@Component({
  selector: 'app-projects-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './projects-section.html',
  styleUrl: './projects-section.scss',
})
export class ProjectsSection {
  readonly projects = input.required<readonly Project[]>();
}
