import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FEATURES, FEATURES_HEADER } from '../../../../data/features.data';
import { Reveal } from '../../../../shared/directives/reveal';

@Component({
  selector: 'app-daily-jobs',
  imports: [NgOptimizedImage, RouterLink, Reveal],
  templateUrl: './daily-jobs.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DailyJobs {
  protected readonly header = FEATURES_HEADER;
  protected readonly features = FEATURES;
}
