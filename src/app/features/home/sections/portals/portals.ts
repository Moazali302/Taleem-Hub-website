import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SITE } from '../../../../core/config/site.config';
import { DAY_STEPS, PORTALS, PORTALS_HEADER } from '../../../../data/portals.data';
import { Reveal } from '../../../../shared/directives/reveal';
import { CheckIcon } from '../../../../shared/ui/check-icon/check-icon';

@Component({
  selector: 'app-portals',
  imports: [NgOptimizedImage, Reveal, CheckIcon],
  templateUrl: './portals.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Portals {
  protected readonly header = PORTALS_HEADER;
  protected readonly daySteps = DAY_STEPS;
  protected readonly portals = PORTALS;
  protected readonly loginUrl = SITE.portalUrl;
}
