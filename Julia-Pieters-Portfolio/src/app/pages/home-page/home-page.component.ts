import { Component, OnDestroy, signal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../../reveal.directive';
import { PROJECTS } from '../../data/projects';

@Component({
  selector: 'app-home-page',
  imports: [NgOptimizedImage, RouterLink, RevealDirective],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss'
})
export class HomePageComponent implements OnDestroy {
  roles = ['front-end developer', 'UX/UI designer', 'video editor', 'web developer bij Nedbase'];
  roleIndex = signal(0);
  private timer = setInterval(() => this.roleIndex.update(i => (i + 1) % this.roles.length), 2400);

  skills = ['Angular', 'TypeScript', 'UX Research', 'Prototyping', 'Figma', 'Design systems', 'PHP & SQL', 'Data science', 'Video editing'];

  focus = [
    { icon: '⌨️', title: 'Front-end development', text: 'Van design naar werkende interface: schaalbaar, consistent en met oog voor detail.' },
    { icon: '✏️', title: 'UX/UI design', text: 'Onderzoeken wat gebruikers echt nodig hebben en dat vertalen naar heldere ontwerpen.' },
    { icon: '🎬', title: 'Video editing', text: 'Verhalen vertellen met beeld, van projectvideo tot korte edit.' },
  ];

  featured = PROJECTS.slice(0, 3);

  ngOnDestroy() {
    clearInterval(this.timer);
  }
}
