import { ProblemItem } from '../shared/models/home-content.model';

export const PROBLEMS_HEADER = {
  title: 'Built around a principal’s real problems',
  subtitle: 'Each module starts with a daily headache and shows how it is handled.',
  cta: 'Explore all services',
};

export const PROBLEMS: ProblemItem[] = [
  {
    title: 'Admissions and records',
    question: '“Where is this student’s file?”',
    description:
      'Student and teacher profiles in one place. A new admission gets a fee record automatically.',
  },
  {
    title: 'Timetable and classes',
    question: '“Who is teaching Class 8 now?”',
    description: 'Assign teachers to subjects and classes. Everyone sees the same timetable.',
  },
  {
    title: 'Attendance',
    question: '“Did my teachers arrive on time?”',
    description: 'Teacher check-in with time and location, class attendance and monthly reports.',
  },
  {
    title: 'Fee management',
    question: '“Who has not paid this month?”',
    description: 'Fee history, outstanding balance, vouchers and due-date reminders.',
  },
  {
    title: 'Exams and results',
    question: '“Why are results always late?”',
    description: 'Exam schedule, marks entry, your approval, then delivery to parents.',
  },
  {
    title: 'Student performance',
    question: '“Which child needs help?”',
    description: 'Students grouped as Excelling, On Track or Needs Attention.',
  },
  {
    title: 'Parent communication',
    question: '“Parents say they were never told.”',
    description: 'Fee reminders, vouchers and results on WhatsApp.',
  },
  {
    title: 'Complaints',
    question: '“Complaints get lost.”',
    description: 'Teachers and families raise them in the portal and they reach your inbox.',
  },
];
