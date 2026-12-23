import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE } from '../../core/config/site.config';
import { SeoService } from '../../core/services/seo.service';
import { SERVICES } from '../../data/services.data';
import { ServiceGrid } from '../../shared/ui/service-grid/service-grid';

@Component({
  selector: 'app-services',
  imports: [RouterLink, ServiceGrid],
  templateUrl: './services.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Services {
  protected readonly heroImage = '/images/services/exams.webp';

  constructor() {
    const seo = inject(SeoService);

    seo.update({
      title: 'School Management Services | TaleemHub',
      description:
        'Eight connected TaleemHub services for attendance, fees, exams, timetable, student performance, parent communication, leave and complaints, with one login for every role.',
      path: '/services',
    });

    seo.setJsonLd('services', {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'TaleemHub services',
      itemListElement: SERVICES.map((service, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: service.title,
        url: `${SITE.url}/services/${service.slug}`,
      })),
    });
  }
}
