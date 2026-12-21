import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FEE_OVERVIEW } from '../../../../data/fee-overview.data';
import { InView } from '../../../../shared/directives/in-view';
import { Reveal } from '../../../../shared/directives/reveal';

@Component({
  selector: 'app-fee-overview',
  imports: [DecimalPipe, Reveal, InView],
  templateUrl: './fee-overview.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FeeOverview {
  protected readonly content = FEE_OVERVIEW;
  protected readonly pending = this.content.expected - this.content.collected;
  protected readonly collectionRate = Math.round((this.content.collected / this.content.expected) * 100);
}
