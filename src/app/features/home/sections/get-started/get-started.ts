import { ChangeDetectionStrategy, Component } from '@angular/core';
import { GET_STARTED_STEPS, GET_STARTED_TITLE } from '../../../../data/onboarding.data';
import { Reveal } from '../../../../shared/directives/reveal';

@Component({
  selector: 'app-get-started',
  imports: [Reveal],
  templateUrl: './get-started.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GetStarted {
  protected readonly title = GET_STARTED_TITLE;
  protected readonly steps = GET_STARTED_STEPS;
}
