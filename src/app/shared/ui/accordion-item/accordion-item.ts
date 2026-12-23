import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-accordion-item',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <details
      class="group rounded-[14px] border border-line bg-white transition-shadow open:border-gold-500 open:shadow-lg open:shadow-navy-700/10"
      [open]="open()"
    >
      <summary
        class="flex cursor-pointer list-none items-center gap-4 px-5 py-5 font-display text-base font-bold text-navy-950 sm:px-6 sm:text-lg [&::-webkit-details-marker]:hidden"
      >
        @if (number() !== undefined) {
          <span class="grid size-8 flex-none place-items-center rounded-[10px] bg-gold-500 text-[.95rem]">
            {{ number() }}
          </span>
        }
        <span class="flex-1">{{ title() }}</span>
        <span class="text-2xl font-normal leading-none text-navy-700 group-open:hidden" aria-hidden="true">+</span>
        <span class="hidden text-2xl font-normal leading-none text-navy-700 group-open:inline" aria-hidden="true">−</span>
      </summary>
      <div class="flex flex-col gap-3 px-5 pb-6 sm:px-6">
        <ng-content />
      </div>
    </details>
  `,
})
export class AccordionItem {
  readonly title = input.required<string>();
  readonly number = input<number>();
  readonly open = input(false);
}
