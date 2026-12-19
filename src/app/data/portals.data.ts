import { DayStep, PortalItem } from '../shared/models/home-content.model';

export const PORTALS_HEADER = {
  title: 'A portal for every person',
  subtitle: 'A school day with TaleemHub:',
};

export const DAY_STEPS: DayStep[] = [
  {
    time: 'Morning',
    description: 'Teachers check in with time and location. You see who is missing and arrange cover.',
  },
  { time: 'Class time', description: 'Teachers mark student attendance from their class list.' },
  {
    time: 'Office hours',
    description: 'Accounts staff review pending fees and share vouchers with parents.',
  },
  {
    time: 'Day end',
    description: 'You review complaints, results waiting for approval and the day’s record.',
  },
];

export const PORTALS: PortalItem[] = [
  {
    id: 'admin-portal',
    audience: 'For owners and principals',
    title: 'School Admin Portal',
    tagline: 'Your control room for the whole school.',
    features: [
      'Staff and student records',
      'Classes and timetable',
      'Fees and attendance oversight',
      'Result approval and complaints',
    ],
    image: {
      src: '/images/portal-admin.webp',
      alt: 'School administrator working on a laptop in her office',
    },
  },
  {
    id: 'teacher-portal',
    audience: 'For teaching staff',
    title: 'Teacher Portal',
    tagline: 'Daily class work without the paperwork.',
    features: [
      'My classes and timetable',
      'Class and self attendance',
      'Marks and result submission',
      'Salary record and complaints',
    ],
    image: {
      src: '/images/portal-teacher.webp',
      alt: 'Smiling teacher sitting at her desk in front of a blackboard',
    },
  },
  {
    id: 'family-portal',
    audience: 'For families',
    title: 'Student and Parent Portal',
    tagline: 'Stay informed without visiting the office.',
    features: [
      'Timetable and exam schedule',
      'Attendance history',
      'Fee status and vouchers',
      'Results and announcements',
    ],
    image: {
      src: '/images/portal-family.webp',
      alt: 'Father helping his son with homework at a table',
    },
  },
];
