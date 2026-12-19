import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SITE } from '../../core/config/site.config';
import { SeoService } from '../../core/services/seo.service';
import { Hero } from './sections/hero/hero';

@Component({
  selector: 'app-home',
  imports: [Hero],
  templateUrl: './home.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  private readonly seo = inject(SeoService);

  constructor() {
    this.seo.update({
      title: 'TaleemHub | School Management Software for Pakistan',
      description: SITE.description,
      path: '/',
    });

    this.seo.setJsonLd('organization', {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          name: SITE.name,
          url: SITE.url,
          email: SITE.email,
        },
        {
          '@type': 'WebSite',
          name: SITE.name,
          url: SITE.url,
        },
      ],
    });
  }
}
