import { Directive, ElementRef, OnDestroy, OnInit, input } from '@angular/core';

/** Fades/slides an element in once it scrolls into view. */
@Directive({ selector: '[reveal]' })
export class RevealDirective implements OnInit, OnDestroy {
  revealDelay = input(0);
  private observer?: IntersectionObserver;

  constructor(private el: ElementRef<HTMLElement>) {}

  ngOnInit() {
    const node = this.el.nativeElement;
    node.classList.add('reveal');
    node.style.transitionDelay = `${this.revealDelay()}ms`;
    this.observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        node.classList.add('is-visible');
        this.observer?.disconnect();
      }
    }, { threshold: 0.15 });
    this.observer.observe(node);
  }

  ngOnDestroy() {
    this.observer?.disconnect();
  }
}
