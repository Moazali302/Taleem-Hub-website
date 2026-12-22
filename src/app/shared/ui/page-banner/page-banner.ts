import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-page-banner',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="relative isolate overflow-hidden bg-navy-700">
      @if (image()) {
        <img
          [src]="image()"
          alt=""
          width="768"
          height="432"
          fetchpriority="high"
          decoding="async"
          class="absolute inset-0 -z-20 size-full scale-110 object-cover blur-sm"
        />
      }
      <div class="absolute inset-0 -z-10 bg-navy-700/90" aria-hidden="true"></div>

      <div class="container-page py-14 text-center sm:py-20">
        <h1 class="animate-fade-up text-3xl font-bold text-white motion-reduce:animate-none sm:text-5xl">
          {{ title() }}
        </h1>
        @if (subtitle()) {
          <p
            class="animate-fade-up mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/80 [animation-delay:150ms] motion-reduce:animate-none sm:text-base"
          >
            {{ subtitle() }}
          </p>
        }
      </div>
    </section>
  `,
})
export class PageBanner {
  readonly title = input.required<string>();
  readonly subtitle = input<string>();
  readonly image = input<string>();
}