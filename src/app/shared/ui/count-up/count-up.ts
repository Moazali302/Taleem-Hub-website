import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  inject,
  input,
  signal,
} from '@angular/core';

@Component({
  selector: 'app-count-up',
  template: '{{ display() }}',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'tabular-nums' },
})
export class CountUp {
  readonly value = input.required<number>();
  readonly duration = input(1400);

  private readonly current = signal<number | null>(null);
  protected readonly display = computed(() => this.current() ?? this.value());

  private frameId = 0;

  constructor() {
    inject(DestroyRef).onDestroy(() => {
     if (this.frameId) {
    cancelAnimationFrame(this.frameId);
  }
});

    afterNextRender(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
      }
      this.animate();
    });
  }

  private animate(): void {
    const target = this.value();
    const duration = this.duration();
    const startTime = performance.now();

    const tick = (now: number): void => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      this.current.set(Math.round(target * eased));

      if (progress < 1) {
        this.frameId = requestAnimationFrame(tick);
      }
    };

    this.current.set(0);
    this.frameId = requestAnimationFrame(tick);
  }
}
