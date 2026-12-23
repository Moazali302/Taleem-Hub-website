import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SERVICES } from '../../../data/services.data';

@Component({
  selector: 'app-service-grid',
  imports: [RouterLink],
  templateUrl: './service-grid.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServiceGrid {
  readonly title = input.required<string>();
  /** Slug of a service to leave out (used on that service's own page). */
  readonly exclude = input<string>();

  protected readonly services = computed(() =>
    SERVICES.filter((service) => service.slug !== this.exclude()),
  );
}
