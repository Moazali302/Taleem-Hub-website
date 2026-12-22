export const DOCS = {
  title: 'Documentation',
  subtitle: 'Choose your role and follow the steps. No technical knowledge needed.',
  guides: [
    {
      id: 'admin',
      role: 'School Admin',
      steps: [
        { title: 'Sign in', description: 'Use email, password and the code sent to your email.' },
        { title: 'Add people', description: 'Create teacher and student profiles.' },
        { title: 'Assign classes', description: 'Link each teacher to subjects and classes.' },
        { title: 'Run the school', description: 'Track attendance and fees, and finalize results.' },
      ],
    },
    {
      id: 'teacher',
      role: 'Teacher',
      steps: [
        { title: 'Sign in', description: 'You land directly on your teacher dashboard.' },
        { title: 'Check in', description: 'Mark your own attendance with time and location.' },
        { title: 'Mark your class', description: 'Open the class list and record attendance.' },
        { title: 'Submit results', description: 'Enter marks and send them for approval.' },
      ],
    },
    {
      id: 'family',
      role: 'Student / Parent',
      steps: [
        { title: 'Sign in', description: 'Open your student portal.' },
        { title: 'Check timetable', description: 'See classes and the exam schedule.' },
        { title: 'Track progress', description: 'View attendance, fees and results.' },
        { title: 'Raise a concern', description: 'Send a complaint to the school.' },
      ],
    },
  ],
};

export const ABOUT = {
  title: 'More than software. A partner for your school.',
  paragraphs: [
    'TaleemHub is a school management platform for owners and principals. Many schools still run on paper registers, scattered spreadsheets and busy WhatsApp groups, and the owner is left asking basic questions: who came today, who has paid, how are the results? We built TaleemHub to answer them from one place.',
    'The platform brings admissions, attendance, fees, exams, timetables and parent communication together. Admins, teachers, students and parents each get their own portal, so everyone sees what they need and nothing more.',
    'We do not want to hand you a tool and disappear. Our personal assistant answers your queries, your first week is free, and we grow with your school.',
  ],
  stats: [
    { value: '3', label: 'Plans to fit your size' },
    { value: '4', label: 'Role-based portals' },
    { value: '8', label: 'Connected services' },
    { value: '1 week', label: 'Free trial' },
  ],
};

export const SECURITY = {
  title: 'Your data stays yours, and stays safe',
  subtitle:
    'A school holds children’s records and family fee details. We treat that as a trust, and protect it at every step.',
  items: [
    { title: 'Separate data for every school', description: 'Each school’s information is kept apart from every other school’s. Staff, students and parents can never see another school’s records.' },
    { title: 'The right access for each role', description: 'Teachers, students and admins see only what their role allows. Rules are checked on the server too, so hiding a button is never the only protection.' },
    { title: 'Verified sign-in', description: 'Every login needs a password and a one-time code sent to the user’s email. Passwords are stored in protected form, not as plain text.' },
    { title: 'Your records are never deleted', description: 'If access to a school is paused, for example for a pending payment, its data is kept and not erased.' },
  ],
};

export const PARTNER = {
  title: 'A relationship, not a one-time purchase',
  description:
    'Schools change: new classes arrive, staff come and go, and enrollment grows. Your system should grow calmly with you, without a restart every time.',
  points: [
    { title: 'Start easy.', description: 'See a demo, then try TaleemHub free for a week.' },
    { title: 'Never feel alone.', description: 'A personal assistant is there for your questions.' },
    { title: 'Grow without disruption.', description: 'Move from Basic to Advanced or Premium as your school grows.' },
    { title: 'Stay informed.', description: 'New features and maintenance notices reach you inside your portal.' },
  ],
  closing: 'Your school’s records deserve the care you give your students.',
  cta: 'Request Demo',
};

export const FAQ = {
  title: 'Questions? We’ve got you.',
  subtitle: 'Straight answers to what school owners usually ask before getting started.',
  items: [
    { question: 'Is my school’s data private?', answer: 'Each school’s data is kept separate. Users sign in with a password and email code, and see only what their role allows.' },
    { question: 'My staff are not technical. Can they use it?', answer: 'Each role gets its own simple portal with only the tasks it needs. Request a demo to see it with your team.' },
    { question: 'What if my school grows beyond the plan limit?', answer: 'Move to a higher plan. Premium has no student or teacher limit.' },
    { question: 'Can I try before paying?', answer: 'Yes, there is a 1-week free trial.' },
    { question: 'How much does it cost?', answer: 'Rs 2,500, Rs 4,000 or Rs 7,000 per month, depending on your school’s size and the features you need.' },
    { question: 'How do parents see results and fees?', answer: 'Through the Student portal. Advanced and Premium plans also send WhatsApp notifications.' },
    { question: 'Who helps if we get stuck?', answer: 'Every plan comes with a personal assistant for your queries.' },
  ],
};
