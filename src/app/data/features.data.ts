import { FeatureItem, SectionHeader } from '../shared/models/feature.model';

export const FEATURES_HEADER: SectionHeader = {
  eyebrow: 'Why schools choose TaleemHub',
  title: 'Four everyday jobs, handled',
  subtitle: 'The daily work that eats your staff’s time, made simple and visible.',
};

export const FEATURES: FeatureItem[] = [
  {
    id: 'attendance',
    badge: '01 · Attendance',
    title: 'Attendance without registers',
    description:
      'A school day starts with one question: who is here? TaleemHub answers it without paper registers or month-end counting. Teachers mark their class from a ready student list, and their own check-in is saved with the exact time and location, so you have a record you can trust.',
    bullets: [
      'One-tap student attendance, class by class',
      'Teacher check-in with time and live location',
      'Monthly reports for staff and students, compiled automatically',
    ],
    ctaLabel: 'Explore attendance',
    ctaLink: '/services/attendance',
    image: {
      src: '/images/attendence.webp',
      alt: 'Printed school attendance sheet with ticked names and a green pen',
      chip: 'Daily attendance',
    },
    imagePosition: 'left',
  },
  {
    id: 'fees',
    badge: '02 · Fees',
    title: 'Fees and finance under control',
    description:
      'Fee follow-up should not mean turning ledger pages or relying on memory. Each new admission gets a fee record automatically, so your office can see what has been paid, what is outstanding and who needs a reminder.',
    bullets: [
      'Complete payment history for every student',
      'Fee vouchers available in the student portal',
      'Due-date reminders to parents on WhatsApp (Advanced and Premium)',
    ],
    ctaLabel: 'Explore fees',
    ctaLink: '/services/fees',
    image: {
      src: '/images/finance.webp',
      alt: 'Accountant reviewing fee collection charts on a laptop',
      chip: 'Rs · Fee tracking',
    },
    imagePosition: 'right',
  },
  {
    id: 'teaching',
    badge: '03 · Teachers',
    title: 'Teachers spend time teaching',
    description:
      'Good teachers should not lose their free periods to paperwork. Their portal shows today’s classes, student lists and exam work in one place. Marks are entered once and sent to you for approval, with no repeated copying between sheets.',
    bullets: [
      'Live timetable based on your class assignments',
      'Marks and grades entry, then one submission for review',
      'Personal salary record and attendance history',
    ],
    ctaLabel: 'Explore timetable',
    ctaLink:  '/services/timetable',
    image: {
      src: '/images/teachertimes.webp',
      alt: 'Teacher talking with a group of students at a classroom table',
      chip: 'Teacher portal',
    },
    imagePosition: 'left',
  },
  {
    id: 'students',
    badge: '04 · Students',
    title: 'Every student stays visible',
    description:
      'In a busy school, a struggling child is easy to miss until the final result. TaleemHub reads attendance and exam performance together and places each student in a clear category, so teachers and parents can step in early.',
    bullets: [
      'Excelling, On Track and Needs Attention categories',
      'Monthly report of attendance and exam performance',
      'Families follow results and attendance in the student portal',
    ],
    ctaLabel: 'Explore performance',
    ctaLink:  '/services/performance',
    image: {
      src: '/images/students.webp',
      alt: 'Group of students writing together at a school desk',
      chip: 'Student progress',
    },
    imagePosition: 'right',
  },
];
