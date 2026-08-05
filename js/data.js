/* ============================================================
   PlaceHub — Seed data (demo)
   ============================================================ */

const SEED = {
  user: {
    id: 's1',
    name: 'Aarav Sharma',
    email: 'aarav.sharma@campus.edu.in',
    program: 'B.Tech · Computer Science',
    batch: '2027',
    cgpa: 8.7,
    location: 'Bengaluru, IN',
    resume: 92,
    skills: ['React', 'Python', 'SQL', 'Node.js', 'Figma', 'AWS'],
    avatar: 'AS',
    placed: false
  },

  peers: [
    { id: 's2', name: 'Priya Nair',  cgpa: 8.9, program: 'B.Tech · CSE',  offers: 2, placed: 'TechNova Inc', avatar: 'PN' },
    { id: 's3', name: 'Rohan Verma', cgpa: 8.2, program: 'B.Tech · IT',   offers: 1, placed: 'FinEdge Analytics', avatar: 'RV' },
    { id: 's4', name: 'Sneha Iyer',  cgpa: 9.1, program: 'B.Tech · ECE',  offers: 3, placed: 'DataWorks', avatar: 'SI' },
    { id: 's5', name: 'Kabir Mehta', cgpa: 7.9, program: 'MBA · Finance', offers: 1, placed: 'GreenGrid Energy', avatar: 'KM' },
    { id: 's6', name: 'Ananya Rao',  cgpa: 8.5, program: 'B.Tech · CSE',  offers: 2, placed: 'SkyLabs', avatar: 'AR' }
  ],

  recruiter: {
    company: 'TechNova Inc',
    contact: 'Neha Kapoor',
    role: 'Talent Acquisition Lead',
    industry: 'Software & Cloud',
    openings: 14,
    employees: '2,400+',
    verified: true
  },

  jobs: [
    {
      id: 'j1', title: 'Software Engineer', company: 'TechNova Inc', city: 'Bengaluru', remote: false,
      type: 'Full-time', tags: ['React', 'Node.js', 'System Design'],
      salary: '₹18–24 LPA', posted: 2, openings: 8, deadline: 'Aug 20, 2026',
      logo: 'TN', color: '#6366f1', featured: true, mine: true,
      desc: 'Build and scale customer-facing products on a modern React + Node stack. You will own features end-to-end, from design to deployment.',
      req: ['3+ strong projects in web development', 'Solid DSA & system design fundamentals', 'Comfort with Git, CI/CD and cloud basics'],
      applicants: [
        { id: 's2', name: 'Priya Nair',  cgpa: 8.9, status: 'Shortlisted', date: 'Jul 30, 2026' },
        { id: 's4', name: 'Sneha Iyer',  cgpa: 9.1, status: 'Interview',    date: 'Jul 29, 2026' },
        { id: 's3', name: 'Rohan Verma', cgpa: 8.2, status: 'Applied',      date: 'Aug 1, 2026' },
        { id: 's5', name: 'Kabir Mehta', cgpa: 7.9, status: 'Rejected',     date: 'Jul 28, 2026' },
        { id: 's6', name: 'Ananya Rao',  cgpa: 8.5, status: 'Applied',      date: 'Aug 2, 2026' }
      ]
    },
    {
      id: 'j2', title: 'Data Analyst Intern', company: 'FinEdge Analytics', city: 'Remote', remote: true,
      type: 'Internship', tags: ['Python', 'SQL', 'Tableau'],
      salary: '₹30k / mo', posted: 1, openings: 5, deadline: 'Aug 25, 2026',
      logo: 'FE', color: '#0ea371',
      desc: 'Join our analytics team to build dashboards and models that power credit-risk decisions for 4M+ users.',
      req: ['Strong SQL and Python (pandas)', 'Data storytelling & visualisation skills', 'Available for 6 months']
    },
    {
      id: 'j3', title: 'Machine Learning Engineer', company: 'DataWorks', city: 'Hyderabad', remote: false,
      type: 'Full-time', tags: ['Python', 'PyTorch', 'NLP'],
      salary: '₹22–28 LPA', posted: 3, openings: 4, deadline: 'Aug 30, 2026',
      logo: 'DW', color: '#7c3aed',
      desc: 'Train and deploy LLM-powered products on our MLOps platform serving 60+ enterprise clients.',
      req: ['Hands-on PyTorch / TensorFlow', 'NLP or computer vision project experience', 'Familiarity with model serving pipelines']
    },
    {
      id: 'j4', title: 'UI/UX Designer', company: 'PixelForge Studio', city: 'Mumbai', remote: false,
      type: 'Full-time', tags: ['Figma', 'Design Systems', 'Prototyping'],
      salary: '₹12–16 LPA', posted: 5, openings: 3, deadline: 'Aug 28, 2026',
      logo: 'PF', color: '#ec4899',
      desc: 'Own the design language for award-winning mobile products used by 10M+ people.',
      req: ['Excellent Figma craft', 'A portfolio with shipped product work', 'User research & usability testing basics']
    },
    {
      id: 'j5', title: 'SDE Intern', company: 'SkyLabs', city: 'Bengaluru', remote: false,
      type: 'Internship', tags: ['Java', 'Spring Boot', 'Microservices'],
      salary: '₹40k / mo', posted: 4, openings: 10, deadline: 'Sep 5, 2026',
      logo: 'SL', color: '#0891b2',
      desc: 'Work alongside senior engineers on our satellite-data platform. 85% conversion rate to full-time.',
      req: ['Java + one backend framework', 'REST API design', 'Strong fundamentals in OS & networking']
    },
    {
      id: 'j6', title: 'Product Manager', company: 'GreenGrid Energy', city: 'Delhi', remote: false,
      type: 'Full-time', tags: ['Analytics', 'Roadmapping', 'Agile'],
      salary: '₹16–20 LPA', posted: 6, openings: 2, deadline: 'Aug 22, 2026',
      logo: 'GG', color: '#22c55e',
      desc: 'Drive the roadmap for our grid-analytics suite that helps utilities cut energy waste by 18%.',
      req: ['Strategic thinking + strong analytics', '2+ product internships or projects', 'Excellent written communication']
    },
    {
      id: 'j7', title: 'Business Analyst', company: 'MediCore Health', city: 'Pune', remote: false,
      type: 'Contract', tags: ['Excel', 'Power BI', 'SQL'],
      salary: '₹9–12 LPA', posted: 7, openings: 3, deadline: 'Sep 10, 2026',
      logo: 'MH', color: '#f43f5e',
      desc: 'Translate hospital operations data into decisions for India’s fastest-growing telehealth network.',
      req: ['Advanced Excel & Power BI', 'Process mapping experience', 'Healthcare domain interest']
    },
    {
      id: 'j8', title: 'Cloud Engineer Intern', company: 'CloudMatrix', city: 'Remote', remote: true,
      type: 'Internship', tags: ['AWS', 'Docker', 'Linux'],
      salary: '₹35k / mo', posted: 2, openings: 6, deadline: 'Sep 1, 2026',
      logo: 'CM', color: '#f59e0b',
      desc: 'Help us run a multi-region Kubernetes fleet. You will learn infrastructure-as-code on real workloads.',
      req: ['AWS or GCP fundamentals', 'Docker basics', 'Linux comfort in the terminal']
    },
    {
      id: 'j9', title: 'Full-Stack Developer', company: 'TechNova Inc', city: 'Bengaluru', remote: true,
      type: 'Full-time', tags: ['Next.js', 'TypeScript', 'PostgreSQL'],
      salary: '₹20–26 LPA', posted: 1, openings: 6, deadline: 'Aug 24, 2026',
      logo: 'TN', color: '#6366f1', mine: true,
      desc: 'Ship the next generation of our developer platform with a small, senior team.',
      req: ['TypeScript + Next.js or equivalent', 'Database design (PostgreSQL)', 'End-to-end ownership mindset'],
      applicants: [
        { id: 's6', name: 'Ananya Rao',  cgpa: 8.5, status: 'Interview', date: 'Aug 1, 2026' },
        { id: 's2', name: 'Priya Nair',  cgpa: 8.9, status: 'Shortlisted', date: 'Aug 2, 2026' },
        { id: 's3', name: 'Rohan Verma', cgpa: 8.2, status: 'Applied', date: 'Aug 3, 2026' }
      ]
    }
  ],

  applications: [
    { id: 'a1', jobId: 'j2', status: 'Shortlisted', date: 'Aug 3, 2026' },
    { id: 'a2', jobId: 'j8', status: 'Applied',      date: 'Aug 4, 2026' },
    { id: 'a3', jobId: 'j5', status: 'Interview',    date: 'Jul 30, 2026' },
    { id: 'a4', jobId: 'j1', status: 'Applied',      date: 'Aug 5, 2026' },
    { id: 'a5', jobId: 'j3', status: 'Rejected',     date: 'Jul 25, 2026' }
  ],

  drives: [
    { id: 'd1', company: 'TechNova Inc',     role: 'Software Engineering', date: 'Aug 18, 2026', venue: 'On-campus · Bengaluru', status: 'Upcoming', registered: 340 },
    { id: 'd2', company: 'FinEdge Analytics', role: 'Data Analytics',       date: 'Aug 25, 2026', venue: 'Online',                status: 'Upcoming', registered: 512 },
    { id: 'd3', company: 'SkyLabs',          role: 'SDE Interns',          date: 'Sep 2, 2026',  venue: 'Online',                status: 'Pending approval', registered: 0 },
    { id: 'd4', company: 'DataWorks',        role: 'ML Engineering',       date: 'Jul 30, 2026', venue: 'On-campus · Hyderabad',  status: 'Completed', registered: 178 },
    { id: 'd5', company: 'PixelForge',       role: 'Product Design',       date: 'Jul 12, 2026', venue: 'On-campus · Mumbai',     status: 'Completed', registered: 96 }
  ],

  notifications: [
    { id: 'n1', text: 'TechNova Inc shortlisted you for Software Engineer', time: '2h ago', unread: true,  icon: 'check' },
    { id: 'n2', text: 'Your resume was viewed by SkyLabs — 12 min read',    time: '1d ago', unread: true,  icon: 'eye' },
    { id: 'n3', text: 'Interview scheduled: SkyLabs SDE Intern · Aug 9, 11:00 AM', time: '2d ago', unread: false, icon: 'calendar' }
  ],

  yearPlacements: [
    { y: 2021, v: 62 }, { y: 2022, v: 84 }, { y: 2023, v: 96 },
    { y: 2024, v: 118 }, { y: 2025, v: 142 }, { y: 2026, v: 88 }
  ],

  deptOffers: [
    { d: 'CSE', v: 148 }, { d: 'IT', v: 92 }, { d: 'ECE', v: 76 },
    { d: 'MBA', v: 64 }, { d: 'Mech', v: 41 }, { d: 'Civil', v: 22 }
  ],

  topRecruiters: [
    { name: 'TechNova Inc', hires: 18 }, { name: 'FinEdge', hires: 12 }, { name: 'SkyLabs', hires: 14 },
    { name: 'DataWorks', hires: 9 }, { name: 'CloudMatrix', hires: 7 }, { name: 'GreenGrid', hires: 6 }
  ]
};

function buildSeed() {
  return JSON.parse(JSON.stringify(SEED));
}
