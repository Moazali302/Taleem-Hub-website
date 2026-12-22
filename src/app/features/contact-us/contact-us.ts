import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE } from '../../core/config/site.config';
import { SeoService } from '../../core/services/seo.service';
import { CALLBACK_CTA, CONTACT_BANNER, CONTACT_CARDS } from '../../data/contact.data';
import { Reveal } from '../../shared/directives/reveal';
import { PageBanner } from '../../shared/ui/page-banner/page-banner';

@Component({
  selector: 'app-contact-us',
  imports: [PageBanner, RouterLink, Reveal],
  templateUrl: './contact-us.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactUs {
  protected readonly banner = CONTACT_BANNER;
  protected readonly cards = CONTACT_CARDS;
  protected readonly callback = CALLBACK_CTA;

  constructor() {
    const seo = inject(SeoService);

    seo.update({
      title: 'Contact TaleemHub | Demo, Pricing and Support',
      description:
        'Call, WhatsApp or email the TaleemHub team about pricing, demos or your school’s setup.',
      path: '/contact',
    });

    seo.setJsonLd('contact-page', {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: 'Contact TaleemHub',
      url: `${SITE.url}/contact`,
      mainEntity: {
        '@type': 'Organization',
        name: SITE.name,
        url: SITE.url,
        email: SITE.email,
      },
    });
  }
}
