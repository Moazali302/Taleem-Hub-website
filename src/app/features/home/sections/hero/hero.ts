import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HERO_CONTENT } from '../../../../data/hero.data';
import { CountUp } from '../../../../shared/ui/count-up/count-up';

@Component({
  selector: 'app-hero',
  imports: [NgOptimizedImage, RouterLink, CountUp],
  templateUrl: './hero.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {
  protected readonly content = HERO_CONTENT;
}
