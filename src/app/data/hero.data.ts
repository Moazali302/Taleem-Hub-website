import { HeroContent } from '../shared/models/hero.model';

export const HERO_CONTENT: HeroContent = {
   backgroundImage: '/images/hero.webp',
  backgroundImageSet: '/images/hero-mobile.webp 768w, /images/hero.webp 1920w',
  titleStart: 'Know what is happening in your school,',
  titleHighlight: 'every single day',
  description:
    'Which teacher arrived? Whose fee is pending? Which student is falling behind? TaleemHub answers these from one dashboard, built for school owners and principals.',
  primaryCta: 'Start 1-week free trial',
  secondaryCta: 'Request Demo',
  dashboardTitle: 'Principal’s morning view',
  stats: [
    { value: 18, suffix: '/20', label: 'Teachers present' },
    { value: 94, suffix: '%', label: 'Student attendance' },
    { value: 12, suffix: '', label: 'Fees pending', highlight: true },
  ],
  chartCaption: 'Sample data · monthly attendance trend',
  bars: [
    { label: 'Jan', value: 58 },
    { label: 'Feb', value: 74 },
    { label: 'Mar', value: 62 },
    { label: 'Apr', value: 92 },
    { label: 'May', value: 82 },
    { label: 'Jun', value: 100 },
  ],
};
