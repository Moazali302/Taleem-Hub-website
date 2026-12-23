import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map, tap } from 'rxjs';
import { SITE } from '../../../core/config/site.config';
import { SeoService } from '../../../core/services/seo.service';
import { SERVICES } from '../../../data/services.data';
import { InView } from '../../../shared/directives/in-view';
import { ServiceItem } from '../../../shared/models/service.model';
import { AccordionItem } from '../../../shared/ui/accordion-item/accordion-item';
import { ServiceGrid } from '../../../shared/ui/service-grid/service-grid';

const CHART_MAX_HEIGHT_PX = 170;

@Component({
  selector: 'app-service-detail',
  imports: [RouterLink, InView, AccordionItem, ServiceGrid],
  templateUrl: './service-detail.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServiceDetail {
  private readonly seo = inject(SeoService);

  /** The slug is validated by serviceExistsGuard, so the lookup always succeeds. */
  protected readonly service = toSignal(
    inject(ActivatedRoute).paramMap.pipe(
      map((params) => SERVICES.find((item) => item.slug === params.get('slug'))!),
      tap((service) => this.applySeo(service)),
    ),
    { requireSync: true },
  );

  /** Key features, How it works, Benefits and See it in action come before the FAQs. */
  protected readonly faqStartNumber = 5;

  protected readonly bars = computed(() => {
    const { bars } = this.service().chart;
    const max = Math.max(...bars.map((bar) => bar.value));

    return bars.map((bar) => ({
      ...bar,
      height: Math.round((bar.value / max) * CHART_MAX_HEIGHT_PX),
    }));
  });

  protected readonly chartLabel = computed(() => {
    const { title, unit } = this.service().chart;
    const values = this.bars().map((bar) => `${bar.label} ${bar.value}${unit}`);
    return `${title}, sample data: ${values.join(', ')}`;
  });

  private applySeo(service: ServiceItem): void {
    const path = `/services/${service.slug}`;
    const url = `${SITE.url}${path}`;

    this.seo.update({
      title: `${service.title} for Schools | TaleemHub`,
      description: service.summary,
      path,
      image: service.image,
    });

    this.seo.setJsonLd('service', {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
            { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE.url}/services` },
            { '@type': 'ListItem', position: 3, name: service.title, item: url },
          ],
        },
        {
          '@type': 'Service',
          name: service.title,
          description: service.summary,
          url,
          provider: { '@type': 'Organization', name: SITE.name, url: SITE.url },
        },
        {
          '@type': 'FAQPage',
          mainEntity: service.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer },
          })),
        },
      ],
    });
  }
}
