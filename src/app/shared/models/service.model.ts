import { StepItem } from './home-content.model';

export interface ServiceFeature {
  title: string;
  description: string;
}

export interface ServiceBenefit {
  role: string;
  description: string;
}

export interface ServiceChartBar {
  label: string;
  value: number;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  tagline: string;
  availability: string;
  summary: string;
  image: string;
  imageAlt: string;
  chips: [string, string];
  overview: [string, string];
  features: ServiceFeature[];
  steps: StepItem[];
  benefits: ServiceBenefit[];
  chart: { title: string; unit: string; bars: ServiceChartBar[] };
  faqs: ServiceFaq[];
}
