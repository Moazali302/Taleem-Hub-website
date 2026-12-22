import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PARTNER, SECURITY } from '../../../../data/info.data';
import { Reveal } from '../../../../shared/directives/reveal';
import { CheckIcon } from '../../../../shared/ui/check-icon/check-icon';

@Component({
  selector: 'app-security',
  imports: [RouterLink, CheckIcon, Reveal],
  templateUrl: './security.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Security {
  protected readonly security = SECURITY;
  protected readonly partner = PARTNER;
}
