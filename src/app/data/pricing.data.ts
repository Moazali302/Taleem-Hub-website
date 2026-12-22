import { PlanComparisonRow, PricingPlan } from '../shared/models/home-content.model';

export const PRICING_HEADER = {
  title: 'Simple monthly plans',
  subtitle: 'Every plan includes a 1-week free trial and a personal assistant for your queries.',
  cta: 'Start free trial',
};

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'basic',
    name: 'Basic',
    price: 2500,
    features: [
      'Up to 100 students',
      'Up to 20 teachers',
      'Student and teacher records',
      'Attendance and fee tracking',
    ],
  },
  {
    id: 'advanced',
    name: 'Advanced',
    price: 4000,
    recommended: true,
    features: [
      'Up to 250 students',
      'Up to 50 teachers',
      'Everything in Basic',
      'Exams, results, WhatsApp alerts, monthly reports',
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 7000,
    features: [
      'Unlimited students',
      'Unlimited teachers',
      'Everything in Advanced',
      'WhatsApp AI, your branding, advanced analytics, priority support',
    ],
  },
];

/** Values are ordered the same way as PRICING_PLANS (Basic, Advanced, Premium). */
export const PLAN_COMPARISON: PlanComparisonRow[] = [
  { feature: 'Students', values: ['100', '250', 'Unlimited'] },
  { feature: 'Teachers', values: ['20', '50', 'Unlimited'] },
  { feature: 'Attendance and fees', values: ['Yes', 'Yes', 'Yes'] },
  { feature: 'Exams, results, monthly reports', values: ['No', 'Yes', 'Yes'] },
  { feature: 'WhatsApp notifications', values: ['No', 'Yes', 'Yes'] },
  { feature: 'WhatsApp AI, own branding', values: ['No', 'No', 'Yes'] },
];
