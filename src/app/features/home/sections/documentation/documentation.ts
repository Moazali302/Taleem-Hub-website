import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { DOCUMENTATION } from '../../../../data/documentation.data';
import { Reveal } from '../../../../shared/directives/reveal';
import { CheckIcon } from '../../../../shared/ui/check-icon/check-icon';

@Component({
  selector: 'app-documentation',
  imports: [CheckIcon, Reveal],
  templateUrl: './documentation.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Documentation {
  protected readonly content = DOCUMENTATION;
  protected readonly activeId = signal(DOCUMENTATION.guides[0].id);
}