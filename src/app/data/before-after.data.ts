import { ComparisonRow } from '../shared/models/home-content.model';

export const BEFORE_AFTER = {
  title: 'Before and after TaleemHub',
  columns: { task: 'School task', manual: 'Manual way', withApp: 'With TaleemHub' },
  rows: [
    {
      task: 'Attendance',
      manual: 'Paper registers, totals at month end',
      withApp: 'Marked daily, reports compiled automatically',
    },
    {
      task: 'Fees',
      manual: 'Searching ledgers for defaulters',
      withApp: 'Pending list and reminders',
    },
    {
      task: 'Results',
      manual: 'Hand-made sheets, parents wait',
      withApp: 'Teacher enters, you approve, parents receive',
    },
    {
      task: 'Parent updates',
      manual: 'Scattered calls and groups',
      withApp: 'WhatsApp messages from one system',
    },
  ] satisfies ComparisonRow[],
};
