import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE } from '../../../../core/config/site.config';
import { SeoService } from '../../../../core/services/seo.service';
import { PLAN_COMPARISON, PRICING_HEADER, PRICING_PLANS } from '../../../../data/pricing.data';
import { Reveal } from '../../../../shared/directives/reveal';

@Component({
  selector: 'app-pricing',
  imports: [DecimalPipe, RouterLink, Reveal],
  templateUrl: './pricing.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Pricing {
  protected readonly header = PRICING_HEADER;
  protected readonly plans = PRICING_PLANS;
  protected readonly comparison = PLAN_COMPARISON;

  constructor() {
    inject(SeoService).setJsonLd('software', {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: SITE.name,
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Web',
      offers: PRICING_PLANS.map((plan) => ({
        '@type': 'Offer',
        name: plan.name,
        price: plan.price,
        priceCurrency: 'PKR',
        description: 'Per month, includes a 1-week free trial',
      })),
    });
  }
}
