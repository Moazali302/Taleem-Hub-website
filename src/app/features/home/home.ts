import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SITE } from '../../core/config/site.config';
import { SeoService } from '../../core/services/seo.service';
import { Hero } from './sections/hero/hero';
import { DailyJobs } from './sections/daily-jobs/daily-jobs';
import { Problems } from './sections/problems/problems';
import { Portals } from './sections/portals/portals';

@Component({
  selector: 'app-home',
  imports: [Hero,DailyJobs,Problems,Portals],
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
