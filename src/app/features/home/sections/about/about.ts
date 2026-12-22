import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ABOUT } from '../../../../data/info.data';
import { Reveal } from '../../../../shared/directives/reveal';

@Component({
  selector: 'app-about',
  imports: [Reveal],
  templateUrl: './about.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class About {
  protected readonly content = ABOUT;
  protected readonly image = '/images/partner.webp';
}
