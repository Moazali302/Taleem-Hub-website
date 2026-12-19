import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROBLEMS, PROBLEMS_HEADER } from '../../../../data/problems.data';
import { Reveal } from '../../../../shared/directives/reveal';

@Component({
  selector: 'app-problems',
  imports: [RouterLink, Reveal],
  templateUrl: './problems.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Problems {
  protected readonly header = PROBLEMS_HEADER;
  protected readonly problems = PROBLEMS;
}
