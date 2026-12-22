import { RoleGuide } from '../shared/models/home-content.model';

export const DOCUMENTATION = {
  eyebrow: 'Documentation',
  title: 'Learn TaleemHub in minutes',
  subtitle: 'Pick your role and follow the steps. No technical knowledge needed.',
  rolesTitle: 'Choose your role',
  signInNote:
    'Everyone signs in the same way: email and password, then a one-time code sent to your email. You land on the dashboard for your role.',
  tipsTitle: 'Good to know',
  abilitiesTitle: 'What you can do',
  guides: [
    {
      id: 'admin',
      role: 'School Admin',
      summary: 'Your control room: set up the school once, then watch everything from one dashboard.',
      steps: [
        { title: 'Sign in', description: 'Use email, password and the code sent to your email.' },
        { title: 'Add people', description: 'Create teacher and student profiles.' },
        { title: 'Assign classes', description: 'Link each teacher to subjects and classes.' },
        { title: 'Run the school', description: 'Track attendance and fees, and finalize results.' },
      ],
      tips: [
        'Adding a student creates their fee record automatically.',
        'Results reach parents only after you finalize them.',
      ],
      abilities: [
        'Staff and student records',
        'Classes and timetable',
        'Fees and vouchers',
        'Attendance reports',
        'Exams and results',
        'Complaints inbox',
      ],
    },
    {
      id: 'teacher',
      role: 'Teacher',
      summary: 'Everything for your classes in one simple portal.',
      steps: [
        { title: 'Sign in', description: 'You land directly on your teacher dashboard.' },
        { title: 'Check in', description: 'Mark your own attendance with time and location.' },
        { title: 'Mark your class', description: 'Open the class list and record attendance.' },
        { title: 'Submit results', description: 'Enter marks and send them for approval.' },
      ],
      tips: [
        'Your check-in saves the time and your live location.',
        'Results go to the Admin for review before parents see them.',
      ],
      abilities: [
        'My classes and timetable',
        'Class attendance',
        'Self check-in',
        'Marks entry',
        'Salary record',
        'Raise a complaint',
      ],
    },
    {
      id: 'family',
      role: 'Student / Parent',
      summary: 'A clear view of your child’s school life.',
      steps: [
        { title: 'Sign in', description: 'Open your student portal.' },
        { title: 'Check timetable', description: 'See classes and the exam schedule.' },
        { title: 'Track progress', description: 'View attendance, fees and results.' },
        { title: 'Raise a concern', description: 'Send a complaint to the school.' },
      ],
      tips: [
        'Fee vouchers can be viewed in the portal.',
        'Results appear once the school has finalized them.',
      ],
      abilities: [
        'Timetable',
        'Exam schedule',
        'Attendance report',
        'Fee report and vouchers',
        'Result report',
        'Announcements and complaints',
      ],
    },
  ] satisfies RoleGuide[],
};