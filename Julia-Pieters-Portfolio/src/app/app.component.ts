import { Component, HostListener, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';
import { PROJECTS } from './data/projects';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'Julia-Pieters-Portfolio';
  year = new Date().getFullYear();
  progress = signal(0);
  private router = inject(Router);

  private url = toSignal(
    this.router.events.pipe(
      filter(e => e instanceof NavigationEnd),
      map(e => (e as NavigationEnd).urlAfterRedirects)
    ),
    { initialValue: '' }
  );

  /** On a project detail page: the project that comes after it (wrapping around). */
  nextProject = computed(() => {
    const index = PROJECTS.findIndex(p => '/' + p.slug === this.url());
    return index === -1 ? null : PROJECTS[(index + 1) % PROJECTS.length];
  });

  @HostListener('window:scroll')
  onScroll() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    this.progress.set(max > 0 ? window.scrollY / max : 0);
  }
}
