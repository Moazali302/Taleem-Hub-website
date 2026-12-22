import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { DOCS } from '../../../../data/info.data';

@Component({
  selector: 'app-documentation',
  imports: [],
  templateUrl: './documentation.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Documentation {
  protected readonly content = DOCS;
  protected readonly activeId = signal(DOCS.guides[0].id);
}
