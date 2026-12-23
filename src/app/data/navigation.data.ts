import { LinkGroup, NavItem } from '../shared/models/nav.model';
import { SERVICES } from './services.data';

export const SERVICE_LINKS: NavItem[] = [
  { label: 'All services', path: '/services' },
  ...SERVICES.map((service) => ({ label: service.title, path: `/services/${service.slug}` })),
];
export const NAV_ITEMS: NavItem[] = [
  { label: 'Home' },
  { label: 'Services', children: SERVICE_LINKS },
  { label: 'Pricing', fragment: 'pricing' },
  { label: 'Documentation', fragment: 'documentation' },
  { label: 'About', fragment: 'about' },
  { label: 'Contact', path: '/contact-us' },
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
