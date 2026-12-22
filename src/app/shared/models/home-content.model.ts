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
export interface ComparisonRow {
  task: string;
  manual: string;
  withApp: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: number;
  features: string[];
  recommended?: boolean;
}

export interface PlanComparisonRow {
  feature: string;
  values: string[];
}
export interface ContactAction {
  label: string;
  href: string;
  external?: boolean;
}

export interface ContactCard {
  id: string;
  title: string;
  description: string;
  note?: string;
  actions: ContactAction[];
}
export interface RoleGuide {
  id: string;
  role: string;
  summary: string;
  steps: StepItem[];
  tips: string[];
  abilities: string[];
}
