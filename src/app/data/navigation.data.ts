import { LinkGroup, NavItem } from '../shared/models/nav.model';

export const SERVICE_LINKS: NavItem[] = [
  { label: 'Attendance', fragment: 'attendance' },
  { label: 'Fees and finance', fragment: 'fees' },
  { label: 'Teachers and teaching', fragment: 'teaching' },
  { label: 'Student progress', fragment: 'students' },
];

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home' },
  { label: 'Services', children: SERVICE_LINKS },
  { label: 'Pricing', fragment: 'pricing' },
  { label: 'Documentation', fragment: 'documentation' },
  { label: 'About', fragment: 'about' },
  { label: 'Contact', fragment: 'contact' },
];

export const FOOTER_GROUPS: LinkGroup[] = [
  { title: 'Services', links: SERVICE_LINKS },
  {
    title: 'Resources',
    links: [
      { label: 'Documentation', fragment: 'documentation' },
      { label: 'FAQ', fragment: 'faq' },
      { label: 'About', fragment: 'about' },
    ],
  },
];
