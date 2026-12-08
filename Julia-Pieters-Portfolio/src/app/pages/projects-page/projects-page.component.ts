import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../../reveal.directive';
import { PROJECTS } from '../../data/projects';

@Component({
  selector: 'app-projects-page',
  imports: [RouterLink, RevealDirective],
  templateUrl: './projects-page.component.html',
  styleUrls: ['./projects-page.component.scss']
})
export class ProjectsPageComponent {
  projects = PROJECTS;
  filters = ['Alles', 'Development', 'UX/UI', 'Data'] as const;
  active = signal<string>('Alles');
  visible = computed(() =>
    this.active() === 'Alles'
      ? this.projects
      : this.projects.filter(p => p.categories.includes(this.active() as never))
  );
}
