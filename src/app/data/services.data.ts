import { ServiceItem } from '../shared/models/service.model';

export const SERVICES: ServiceItem[] = [
  {
    slug: 'attendance',
    title: 'Attendance Management',
    tagline: 'Know who is present, every day.',
    availability: 'All plans',
    summary: 'Paper registers hide problems until the month ends. TaleemHub records attendance daily for students and teachers, so absences, late arrivals and patterns are visible while you can still act on them.',
    image: '/images/services/attendance.webp',
    imageAlt: 'Printed attendance sheet with ticked names and a green pen',
    chips: ['Time and location stamped', 'Reports compiled for you'],
    overview: [
      'Attendance is the heartbeat of a school. When it is accurate and timely, everything built on it, from reports to parent conversations, becomes reliable. TaleemHub replaces paper registers with a simple digital routine that fits into the first minutes of every class.',
      'Teachers mark students from a ready class list, and their own check-in records the time and live location. You get a trustworthy daily picture of staff and students, and monthly reports without a single manual count.',
    ],
    features: [
      {
        title: 'Class attendance',
        description: 'Teachers mark each student from a ready class list.',
      },
      {
        title: 'Teacher check-in',
        description: 'Arrival is saved with time and live location.',
      },
      {
        title: 'School-wide view',
        description: 'See present and absent staff at a glance.',
      },
      {
        title: 'Monthly reports',
        description: 'Staff and student reports, compiled by class.',
      },
    ],
    steps: [
      {
        title: 'Sign in',
        description: 'Each person lands on their own dashboard.',
      },
      {
        title: 'Mark attendance',
        description: 'Teachers check in and mark their class.',
      },
      {
        title: 'Admin sees it',
        description: 'The school-wide view updates at once.',
      },
      {
        title: 'Reports compile',
        description: 'Monthly records are ready without manual counting.',
      },
    ],
    benefits: [
      {
        role: 'Owners and principals',
        description: 'Verifiable staff presence and a clear daily picture.',
      },
      {
        role: 'Teachers',
        description: 'Marking takes a few taps, not a register.',
      },
      {
        role: 'Parents',
        description: 'A reliable attendance record for their child.',
      },
    ],
    chart: {
      title: 'Weekly attendance',
      unit: '%',
      bars: [
        {
          label: 'Mon',
          value: 92,
        },
        {
          label: 'Tue',
          value: 95,
        },
        {
          label: 'Wed',
          value: 90,
        },
        {
          label: 'Thu',
          value: 96,
        },
        {
          label: 'Fri',
          value: 88,
        },
      ],
    },
    faqs: [
      {
        question: 'Can I see who is absent today?',
        answer: 'Yes. The Admin sees daily teacher attendance as present or absent, school-wide.',
      },
      {
        question: 'What does a teacher check-in record?',
        answer: 'The exact time and the teacher’s live location, visible to the Admin.',
      },
    ],
  },
  {
    slug: 'fees',
    title: 'Fee Management',
    tagline: 'See paid, pending and due fees at a glance.',
    availability: 'Tracking in all plans · reminders in Advanced and Premium',
    summary: 'Fees keep the school running, yet checking them often means searching ledgers. Every student gets a fee record at admission, so your office always knows what is paid, what is outstanding and who needs a reminder.',
    image: '/images/services/fees.webp',
    imageAlt: 'Person reviewing fee collection growth charts on a laptop',
    chips: ['Fee record from day one', 'Reminders before the due date'],
    overview: [
      'Fee collection decides whether a school can pay salaries, maintain buildings and plan ahead, yet it is often managed through ledgers and memory. TaleemHub gives every student a fee record from the day of admission and keeps it current through the year.',
      'Your office sees what is paid and what is outstanding in seconds, parents view their own balance and vouchers, and reminders go out before the due date, so follow-up becomes a routine instead of a struggle.',
    ],
    features: [
      {
        title: 'Automatic fee record',
        description: 'Created when a student is added for the term.',
      },
      {
        title: 'Payment history',
        description: 'Full history and outstanding balance per student.',
      },
      {
        title: 'Fee vouchers',
        description: 'Viewable in the student portal.',
      },
      {
        title: 'Due-date reminders',
        description: 'Monthly reminders to parents (Advanced and Premium).',
      },
    ],
    steps: [
      {
        title: 'Admit a student',
        description: 'A fee record is created for the term.',
      },
      {
        title: 'Voucher issued',
        description: 'Families can view it in their portal.',
      },
      {
        title: 'Payment recorded',
        description: 'The balance updates for the office.',
      },
      {
        title: 'Reminder sent',
        description: 'Parents are reminded before the next due date.',
      },
    ],
    benefits: [
      {
        role: 'Owners',
        description: 'A clear view of what was collected and what is pending.',
      },
      {
        role: 'Accounts staff',
        description: 'Less chasing and fewer manual entries.',
      },
      {
        role: 'Parents',
        description: 'Transparent balances and vouchers on their phone.',
      },
    ],
    chart: {
      title: 'Fees collected (Rs thousand)',
      unit: 'k',
      bars: [
        {
          label: 'Jul',
          value: 430,
        },
        {
          label: 'Aug',
          value: 445,
        },
        {
          label: 'Sep',
          value: 420,
        },
        {
          label: 'Oct',
          value: 460,
        },
        {
          label: 'Nov',
          value: 450,
        },
        {
          label: 'Dec',
          value: 400,
        },
      ],
    },
    faqs: [
      {
        question: 'Do I create fee records manually?',
        answer: 'No. Adding a student creates their fee record for the current term automatically.',
      },
      {
        question: 'Do parents get reminders?',
        answer: 'Yes, on Advanced and Premium plans, ahead of the due date on WhatsApp.',
      },
    ],
  },
  {
    slug: 'exams',
    title: 'Exams and Results',
    tagline: 'From marks entry to the parent’s phone.',
    availability: 'Advanced and Premium',
    summary: 'Result season usually means late nights and copied sheets. TaleemHub lets teachers enter marks once, lets you review and finalize them, and then delivers the result to parents without any manual step.',
    image: '/images/services/exams.webp',
    imageAlt: 'Student raising a hand in a busy classroom',
    chips: ['Teacher to Admin to Parent', 'Results sent automatically'],
    overview: [
      'Exams are where a school’s credibility is tested. Late results, copying errors and unclear approval make parents anxious and staff tired. TaleemHub gives results a clear path: teacher, then Admin, then parent.',
      'Teachers enter marks once and submit them. You review and finalize, and only then are results released to the student portal and sent to parents by email and WhatsApp. Nothing leaves the school unchecked.',
    ],
    features: [
      {
        title: 'Exam schedule',
        description: 'Published by the Admin and visible to the teachers concerned.',
      },
      {
        title: 'Marks entry',
        description: 'Teachers enter marks and grades per student.',
      },
      {
        title: 'Admin review',
        description: 'Check and finalize before anything is released.',
      },
      {
        title: 'Automatic delivery',
        description: 'Results sent to parents by email and WhatsApp.',
      },
    ],
    steps: [
      {
        title: 'Schedule exam',
        description: 'Admin publishes it for the class.',
      },
      {
        title: 'Enter marks',
        description: 'The teacher records each student’s marks.',
      },
      {
        title: 'Submit for review',
        description: 'Results go to the Admin.',
      },
      {
        title: 'Finalize and send',
        description: 'Parents receive the result automatically.',
      },
    ],
    benefits: [
      {
        role: 'Principals',
        description: 'Control and review before anything reaches parents.',
      },
      {
        role: 'Teachers',
        description: 'Enter marks once and submit.',
      },
      {
        role: 'Parents',
        description: 'Results delivered without visiting the school.',
      },
    ],
    chart: {
      title: 'Class average by subject',
      unit: '%',
      bars: [
        {
          label: 'Math',
          value: 72,
        },
        {
          label: 'Urdu',
          value: 78,
        },
        {
          label: 'English',
          value: 70,
        },
        {
          label: 'Science',
          value: 75,
        },
        {
          label: 'Islamiyat',
          value: 84,
        },
      ],
    },
    faqs: [
      {
        question: 'Can teachers publish results directly?',
        answer: 'No. Teachers submit and the Admin reviews and finalizes before release.',
      },
      {
        question: 'How do parents receive results?',
        answer: 'By email and WhatsApp, and in the student portal.',
      },
    ],
  },
  {
    slug: 'timetable',
    title: 'Classes and Timetable',
    tagline: 'One schedule that everyone can trust.',
    availability: 'All plans',
    summary: 'Timetable confusion wastes the first minutes of every period. You assign which teacher teaches which subject to which class, and the timetable appears automatically for teachers and students.',
    image: '/images/services/timetable.webp',
    imageAlt: 'Smiling teacher sitting in front of a blackboard',
    chips: ['One schedule for everyone', 'Changes reach every portal'],
    overview: [
      'A timetable is only useful when everyone is looking at the same one. Printed schedules age quickly, and a single clash can leave a class without a teacher. TaleemHub builds timetables from one master mapping of teachers, subjects and classes.',
      'Once you assign who teaches what, each teacher and student sees an accurate, live schedule in their own portal. When something changes, you change it once and everyone is up to date.',
    ],
    features: [
      {
        title: 'Teacher, subject, class',
        description: 'Assign who teaches what to which class.',
      },
      {
        title: 'Teacher timetable',
        description: 'Each teacher sees their own classes.',
      },
      {
        title: 'Student timetable',
        description: 'Students see theirs, always current.',
      },
      {
        title: 'Exam schedule',
        description: 'Exams appear in the same place.',
      },
    ],
    steps: [
      {
        title: 'Add classes',
        description: 'Create classes and subjects.',
      },
      {
        title: 'Assign teachers',
        description: 'Link each teacher to subjects and classes.',
      },
      {
        title: 'Timetable appears',
        description: 'Teachers and students see it instantly.',
      },
      {
        title: 'Update anytime',
        description: 'Any change reaches everyone at once.',
      },
    ],
    benefits: [
      {
        role: 'Principals',
        description: 'One master plan to manage and adjust.',
      },
      {
        role: 'Teachers',
        description: 'Know exactly where to be, and when.',
      },
      {
        role: 'Students',
        description: 'A timetable they can trust.',
      },
    ],
    chart: {
      title: 'Periods per teacher, per weekday',
      unit: '',
      bars: [
        {
          label: 'Mon',
          value: 5,
        },
        {
          label: 'Tue',
          value: 6,
        },
        {
          label: 'Wed',
          value: 5,
        },
        {
          label: 'Thu',
          value: 6,
        },
        {
          label: 'Fri',
          value: 4,
        },
      ],
    },
    faqs: [
      {
        question: 'What if the timetable changes?',
        answer: 'Update it once and everyone sees the change in their portal.',
      },
      {
        question: 'Who sets the timetable?',
        answer: 'The School Admin, by assigning teachers to subjects and classes.',
      },
    ],
  },
  {
    slug: 'performance',
    title: 'Student Performance',
    tagline: 'Spot who needs help before results suffer.',
    availability: 'Monthly reports in Advanced and Premium',
    summary: 'In a busy school a struggling child is easy to miss. TaleemHub reads attendance and exam performance together and places each student in a category that updates as new data arrives.',
    image: '/images/services/performance.webp',
    imageAlt: 'Students writing together at a school desk',
    chips: ['Excelling, On Track, Needs Attention', 'Updates automatically'],
    overview: [
      'A struggling student rarely announces it. The signs hide in attendance and in marks, usually in different registers kept by different people. TaleemHub reads both together and gives each student a clear category.',
      'Students are grouped as Excelling, On Track or Needs Attention, and the category updates as new data arrives. Each student also gets a compiled monthly report, so teachers and parents can step in early and talk with facts.',
    ],
    features: [
      {
        title: 'Performance categories',
        description: 'Excelling, On Track or Needs Attention.',
      },
      {
        title: 'Monthly report',
        description: 'Attendance and exam performance together.',
      },
      {
        title: 'Automatic updates',
        description: 'Re-evaluated as new data arrives.',
      },
      {
        title: 'Family visibility',
        description: 'Parents follow results and attendance in the portal.',
      },
    ],
    steps: [
      {
        title: 'Data is recorded',
        description: 'Attendance and results are entered.',
      },
      {
        title: 'Category updates',
        description: 'Each student is re-evaluated automatically.',
      },
      {
        title: 'You review',
        description: 'See who needs support at a glance.',
      },
      {
        title: 'Act early',
        description: 'Talk to teachers and parents in time.',
      },
    ],
    benefits: [
      {
        role: 'Principals',
        description: 'See which students need support at a glance.',
      },
      {
        role: 'Teachers',
        description: 'Know where to focus extra attention.',
      },
      {
        role: 'Parents',
        description: 'Honest, timely visibility into progress.',
      },
    ],
    chart: {
      title: 'Students by category',
      unit: '%',
      bars: [
        {
          label: 'Excelling',
          value: 30,
        },
        {
          label: 'On Track',
          value: 55,
        },
        {
          label: 'Needs Attention',
          value: 15,
        },
      ],
    },
    faqs: [
      {
        question: 'How are categories decided?',
        answer: 'From each student’s attendance and exam performance, updated automatically.',
      },
      {
        question: 'Are monthly reports automatic?',
        answer: 'Yes. Each student gets a compiled monthly report on Advanced and Premium plans.',
      },
    ],
  },
  {
    slug: 'communication',
    title: 'Parent Communication',
    tagline: 'Reach families where they already are.',
    availability: 'WhatsApp in Advanced and Premium',
    summary: 'Email often goes unread and calls do not scale. TaleemHub sends fee reminders, vouchers and results on WhatsApp, keeps announcements in the portals and gives complaints one clear inbox.',
    image: '/images/services/communication.webp',
    imageAlt: 'Father helping his son with homework at a table',
    chips: ['WhatsApp and email', 'One announcements feed'],
    overview: [
      'Parents want to be informed, and schools want to inform them without spending hours on calls. TaleemHub brings communication into the system itself, so reminders, vouchers and results go out when they should.',
      'Messages reach families on WhatsApp and email, announcements appear inside every portal, and a personal assistant is available to answer your questions about using the platform.',
    ],
    features: [
      {
        title: 'Fee reminders',
        description: 'Sent to parents before the due date.',
      },
      {
        title: 'Vouchers and results',
        description: 'Delivered straight to parents.',
      },
      {
        title: 'Announcements',
        description: 'Published once, seen in the portals.',
      },
      {
        title: 'Personal assistant',
        description: 'Answers your questions about using TaleemHub.',
      },
    ],
    steps: [
      {
        title: 'Event happens',
        description: 'A fee is due or a result is finalized.',
      },
      {
        title: 'Message goes out',
        description: 'Parents are notified automatically.',
      },
      {
        title: 'Family checks portal',
        description: 'Details are always available.',
      },
      {
        title: 'Concerns reach you',
        description: 'Complaints land in the Admin inbox.',
      },
    ],
    benefits: [
      {
        role: 'Principals',
        description: 'Reach every family without a phone marathon.',
      },
      {
        role: 'Office staff',
        description: 'No more manual message lists.',
      },
      {
        role: 'Parents',
        description: 'Updates arrive on the app they check daily.',
      },
    ],
    chart: {
      title: 'Automatic messages by type',
      unit: '%',
      bars: [
        {
          label: 'Reminders',
          value: 40,
        },
        {
          label: 'Vouchers',
          value: 30,
        },
        {
          label: 'Results',
          value: 20,
        },
      ],
    },
    faqs: [
      {
        question: 'Which plans include WhatsApp?',
        answer: 'Advanced and Premium plans include WhatsApp notifications.',
      },
      {
        question: 'Can parents ask questions?',
        answer: 'Parents can see fees, attendance and results in their portal. The WhatsApp AI assistant is part of Premium.',
      },
    ],
  },
  {
    slug: 'leave',
    title: 'Leave Management',
    tagline: 'Apply, approve and track leave without paperwork.',
    availability: 'All plans',
    summary: 'Leave requests on paper or by phone get lost, and nobody is sure who is absent with permission. With TaleemHub, leave is requested in the portal, decided by the Admin and kept on record, so attendance and planning stay clear.',
    image: '/images/services/leave.webp',
    imageAlt: 'Teacher talking with students at a classroom table',
    chips: ['Request, approve, record', 'Decisions kept on file'],
    overview: [
      'Leave requests that travel by phone call or hallway conversation are easy to forget and hard to prove. TaleemHub gives teachers and students a formal, simple way to ask, and gives the Admin one place to decide.',
      'Every request and its decision stay on record, so approved leave is clearly separate from unexplained absence. Your school keeps a clean history without extra paperwork.',
    ],
    features: [
      {
        title: 'Online requests',
        description: 'Teachers and students submit dates and reasons.',
      },
      {
        title: 'Admin decision',
        description: 'Approve or decline in one place.',
      },
      {
        title: 'Permanent record',
        description: 'Every request and decision stays on file.',
      },
      {
        title: 'Attendance clarity',
        description: 'Approved leave is easy to recognise.',
      },
    ],
    steps: [
      {
        title: 'Request leave',
        description: 'The person submits dates and a reason.',
      },
      {
        title: 'Admin reviews',
        description: 'The request reaches the Admin’s portal.',
      },
      {
        title: 'Decision recorded',
        description: 'Approval or decline is saved with the request.',
      },
      {
        title: 'Attendance stays clear',
        description: 'Approved leave is easy to tell from unexplained absence.',
      },
    ],
    benefits: [
      {
        role: 'Principals',
        description: 'Control and a clean paper trail.',
      },
      {
        role: 'Teachers',
        description: 'Ask for leave without chasing anyone.',
      },
      {
        role: 'Students and parents',
        description: 'A clear answer on every request.',
      },
    ],
    chart: {
      title: 'Leave requests by month',
      unit: '',
      bars: [
        {
          label: 'Jul',
          value: 12,
        },
        {
          label: 'Aug',
          value: 18,
        },
        {
          label: 'Sep',
          value: 9,
        },
        {
          label: 'Oct',
          value: 15,
        },
        {
          label: 'Nov',
          value: 11,
        },
      ],
    },
    faqs: [
      {
        question: 'Who approves leave?',
        answer: 'The School Admin reviews each request in their portal.',
      },
      {
        question: 'Is leave history kept?',
        answer: 'Yes. Each request and its decision stays on record.',
      },
    ],
  },
  {
    slug: 'complaints',
    title: 'Complaint Management',
    tagline: 'Every concern heard, tracked and resolved.',
    availability: 'All plans',
    summary: 'Complaints shared in corridors or chat messages are easy to lose. TaleemHub gives teachers, students and parents a proper place to raise a concern, and gives you one inbox to review and resolve it. Complaints are sensitive, so they go only to the school Admin, inside your school’s private data.',
    image: '/images/services/complaints.webp',
    imageAlt: 'School administrator working on a laptop at her desk',
    chips: ['Private to the Admin', 'One organized inbox'],
    overview: [
      'Every school receives complaints. What matters is whether they are heard, handled and remembered. TaleemHub gives teachers and students a formal place to raise concerns, and routes each one to the School Admin.',
      'Complaints stay out of chat groups and corridors. They arrive in one organized inbox, inside your school’s separate and protected data, so you can respond calmly and keep a record of how matters were resolved.',
    ],
    features: [
      {
        title: 'Raise from the portal',
        description: 'Teachers and students can file a concern.',
      },
      {
        title: 'Admin inbox',
        description: 'Every complaint lands in one place.',
      },
      {
        title: 'Review and resolve',
        description: 'Follow up and close the matter.',
      },
      {
        title: 'Protected data',
        description: 'Kept inside your school’s separate data.',
      },
    ],
    steps: [
      {
        title: 'Raise a complaint',
        description: 'The person writes it in their portal.',
      },
      {
        title: 'It reaches the Admin',
        description: 'It goes straight to the Admin’s inbox.',
      },
      {
        title: 'Review and resolve',
        description: 'The Admin follows up and closes the matter.',
      },
      {
        title: 'Record is kept',
        description: 'The history stays safely with your school.',
      },
    ],
    benefits: [
      {
        role: 'Principals',
        description: 'Hear concerns early, before they grow.',
      },
      {
        role: 'Teachers',
        description: 'A formal, safe way to raise issues.',
      },
      {
        role: 'Families',
        description: 'A clear channel to be heard.',
      },
    ],
    chart: {
      title: 'Complaints by month',
      unit: '',
      bars: [
        {
          label: 'Jul',
          value: 8,
        },
        {
          label: 'Aug',
          value: 11,
        },
        {
          label: 'Sep',
          value: 6,
        },
        {
          label: 'Oct',
          value: 9,
        },
        {
          label: 'Nov',
          value: 5,
        },
      ],
    },
    faqs: [
      {
        question: 'Who can see complaints?',
        answer: 'Complaints are routed to the School Admin.',
      },
      {
        question: 'Can teachers raise complaints too?',
        answer: 'Yes. Teachers and students can both raise complaints from their portals.',
      },
    ],
  },
];
