import { FeeOverviewContent } from '../shared/models/home-content.model';

export const FEE_OVERVIEW: FeeOverviewContent = {
  title: 'Fee collection and revenue, clearly',
  description:
    'Fees keep a school running: salaries, rent and bills all depend on them. Yet many owners learn the real position only after hours of checking registers and receipts. TaleemHub keeps a fee record for every student from admission, so you can compare what was expected with what was collected, see the outstanding amount and follow up while there is still time. Parents can check their balance and vouchers in their portal, which means fewer disputes at the office window.',
  expected: 500000,
  collected: 400000,
  labels: {
    expected: 'Expected this month',
    collected: 'Collected revenue',
    pending: 'Pending',
  },
  chartTitle: 'Expected vs collected',
  chartLegend: 'Grey: expected · Navy: collected',
  rateLabel: 'Collection rate',
  months: [
    { label: 'Jul', collectedPercent: 86 },
    { label: 'Aug', collectedPercent: 90 },
    { label: 'Sep', collectedPercent: 84 },
    { label: 'Oct', collectedPercent: 92 },
    { label: 'Nov', collectedPercent: 90 },
    { label: 'Dec', collectedPercent: 80 },
  ],
  scheduleTitle: 'Example monthly fee schedule',
  schedule: [
    { day: '1st', description: 'Vouchers are ready for students.', tone: 'navy' },
    { day: '5th', description: 'Parents get a reminder (Advanced and Premium).', tone: 'navy' },
    { day: '10th', description: 'Due date. Payments are recorded.', tone: 'gold' },
    { day: '11th onward', description: 'Office follows up on pending balances.', tone: 'gold' },
  ],
  note: 'All amounts, dates and charts here are sample data.',
};
