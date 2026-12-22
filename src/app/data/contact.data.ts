import { SITE } from '../core/config/site.config';
import { ContactAction, ContactCard } from '../shared/models/home-content.model';

// Fill these in when available. Empty values keep the related line/card hidden.
const WORKING_HOURS = ''; // e.g. 'Mon to Sat, 9am to 6pm'
const OFFICE_ADDRESS = '';
const MAPS_URL = '';
const SOCIAL_LINKS: ContactAction[] = []; // e.g. { label: 'Facebook', href: 'https://...', external: true }

export const CONTACT_BANNER = {
  title: 'Contact Us',
  subtitle:
    'Questions about TaleemHub, pricing or your school’s setup? Reach the team in whichever way suits you.',
  image: '/images/hero-mobile.webp',
};

export const CONTACT_CARDS: ContactCard[] = [
  {
    id: 'call',
    title: 'Call Us',
    description: 'Talk to our team about plans, demos or support.',
    note: WORKING_HOURS ? `Working hours: ${WORKING_HOURS}` : undefined,
    actions: [
      { label: SITE.phone, href: `tel:${SITE.phone.replace(/\s/g, '')}` },
      { label: 'Chat on WhatsApp', href: SITE.whatsappUrl, external: true },
    ],
  },
  {
    id: 'email',
    title: 'Email',
    description: 'Write to us and our team will get back to you.',
    actions: [{ label: SITE.email, href: `mailto:${SITE.email}` }],
  },
  ...(SOCIAL_LINKS.length
    ? [
        {
          id: 'social',
          title: 'Follow Us',
          description: 'Follow TaleemHub on our social channels.',
          actions: SOCIAL_LINKS,
        },
      ]
    : []),
  ...(OFFICE_ADDRESS
    ? [
        {
          id: 'location',
          title: 'Location',
          description: OFFICE_ADDRESS,
          actions: MAPS_URL ? [{ label: 'Navigate on Maps', href: MAPS_URL, external: true }] : [],
        },
      ]
    : []),
];

export const CALLBACK_CTA = {
  title: 'Prefer a call back?',
  description: 'Request a demo and our team will contact you.',
  cta: 'Request Demo',
};
