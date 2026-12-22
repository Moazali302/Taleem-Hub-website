import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BEFORE_AFTER } from '../../../../data/before-after.data';
import { Reveal } from '../../../../shared/directives/reveal';

@Component({
  selector: 'app-before-after',
  imports: [Reveal],
  templateUrl: './before-after.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BeforeAfter {
  protected readonly content = BEFORE_AFTER;
}
