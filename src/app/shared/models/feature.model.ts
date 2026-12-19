export interface FeatureItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  bullets: string[];
  ctaLabel: string;
  ctaLink: string;
  image: { src: string; alt: string; chip: string };
  imagePosition: 'left' | 'right';
}

export interface SectionHeader {
  eyebrow: string;
  title: string;
  subtitle: string;
}
