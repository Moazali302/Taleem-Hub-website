import { afterNextRender, computed, DestroyRef, Directive, ElementRef, inject, signal } from '@angular/core';

@Directive({ selector: '[appInView]', exportAs: 'inView' })
export class InView {
  private readonly element: HTMLElement = inject(ElementRef).nativeElement;
  private readonly destroyRef = inject(DestroyRef);
  private readonly armed = signal(false);
  private readonly inView = signal(false);

  /** True only in the browser, until the element scrolls into view. */
  readonly hidden = computed(() => this.armed() && !this.inView());

  constructor() {
    afterNextRender(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
      }

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) {
            return;
          }
          this.inView.set(true);
          observer.disconnect();
        },
        { threshold: 0.3 },
      );

      this.armed.set(true);
      observer.observe(this.element);
      this.destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
