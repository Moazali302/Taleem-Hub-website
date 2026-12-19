export interface HeroStat {
  value: number;
  suffix: string;
  label: string;
  highlight?: boolean;
}

export interface HeroBar {
  label: string;
  value: number;
}

export interface HeroContent {
  backgroundImage: string;
  backgroundImageSet: string;
  titleStart: string;
  titleHighlight: string;
  description: string;
  primaryCta: string;
  secondaryCta: string;
  dashboardTitle: string;
  stats: HeroStat[];
  chartCaption: string;
  bars: HeroBar[];
}
