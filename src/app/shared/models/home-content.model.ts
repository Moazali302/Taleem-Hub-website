export interface ProblemItem {
  title: string;
  question: string;
  description: string;
}

export interface DayStep {
  time: string;
  description: string;
}

export interface PortalItem {
  id: string;
  audience: string;
  title: string;
  tagline: string;
  features: string[];
  image: { src: string; alt: string };
}
export interface StepItem {
  title: string;
  description: string;
}

export interface MonthlyCollection {
  label: string;
  collectedPercent: number;
}

export interface FeeScheduleItem {
  day: string;
  description: string;
  tone: 'navy' | 'gold';
}

export interface FeeOverviewContent {
  title: string;
  description: string;
  expected: number;
  collected: number;
  labels: { expected: string; collected: string; pending: string };
  chartTitle: string;
  chartLegend: string;
  rateLabel: string;
  months: MonthlyCollection[];
  scheduleTitle: string;
  schedule: FeeScheduleItem[];
  note: string;
}
