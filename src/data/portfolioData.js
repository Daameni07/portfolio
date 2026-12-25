export const PROFILE = {
  name: 'Daameni Govathoti',
  monogram: 'DG',
  title: 'Full Stack Developer | AI & ML Undergraduate',
  headline: 'Building Intelligent Web Experiences.',
  summary:
    "I'm a final-year B.Tech Computer Science and Engineering (AI & ML) student with hands-on experience across two full-stack development internships—shipping MERN stack web applications, Whisper-based speech-to-text pipelines, open-source LLM workflows, and RBAC-secured REST APIs.",
  location: 'Guntur, Andhra Pradesh, India',
  shortLocation: 'Guntur, India',
  email: 'gdaameni777@gmail.com',
  github: 'https://github.com/Daameni07',
  linkedin: 'https://www.linkedin.com/in/daameni-govathoti-7094a1305',
  resumePath: './documents/Daameni_Govathoti_Resume.pdf',
  resumeFileName: 'Daameni_Govathoti_Resume.pdf',
  portraitPath: './images/profile.jpg',
  portraitWebp: './images/profile.webp',
  availability: 'Final-Year B.Tech CSE (AI & ML) · Open to Software & Full-Stack Roles',
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const ACHIEVEMENTS = [
  {
    value: '9.4',
    suffix: '/10',
    label: 'B.Tech CGPA',
    detail: 'CSE (AI & ML) · Full Stack Minor',
    accent: 'teal',
  },
  {
    value: '2',
    suffix: '',
    label: 'Full Stack Internships',
    detail: 'IIT Ropar Lab & Infosys Springboard',
    accent: 'orange',
  },
  {
    value: '3',
    suffix: '',
    label: 'Featured Projects',
    detail: 'Deployed with live demos & source',
    accent: 'teal',
  },
  {
    value: '8',
    suffix: '+',
    label: 'Secured REST APIs',
    detail: 'RBAC-protected at Infosys Springboard',
    accent: 'orange',
  },
];

export const ABOUT_DATA = {
  kicker: 'About Me',
  heading: 'Bridging Full-Stack Engineering with Applied AI.',
  paragraphs: [
    "I'm a final-year B.Tech student in Computer Science and Engineering (AI & ML) at R.V.R & J.C College of Engineering, Guntur, with a Minor in Full Stack Web Development and a 9.4/10 CGPA.",
    'Across two full-stack development internships—at Vicharanashala Lab, IIT Ropar and Infosys Springboard—I have taken features from initial design through implementation, testing, pull-request reviews, and production fixes.',
    'My work centers on building practical, user-focused software: wiring OpenAI Whisper transcription and open-source LLM pipelines into clean React interfaces, structuring Express and MongoDB backends, and enforcing role-based access control on REST APIs.',
  ],
  pillars: [
    {
      id: 'fullstack',
      title: 'Full Stack Development',
      description:
        'End-to-end web applications built with React.js, Tailwind CSS, Node.js, Express.js, and MongoDB.',
      icon: 'Layers',
      accent: 'orange',
    },
    {
      id: 'ai-llm',
      title: 'Applied AI & LLM Integration',
      description:
        'Multi-format AI pipelines combining OpenAI Whisper speech-to-text and open-source LLMs for voice, text, and PDF processing.',
      icon: 'Sparkles',
      accent: 'teal',
    },
    {
      id: 'security',
      title: 'Secure API Development',
      description:
        'Structured REST API design protected with Role-Based Access Control (RBAC) across distinct user roles.',
      icon: 'ShieldCheck',
      accent: 'teal',
    },
    {
      id: 'foundations',
      title: 'Problem Solving & CS Core',
      description:
        'Strong grounding in Data Structures & Algorithms, OOP, System Design fundamentals, DBMS, and Operating Systems.',
      icon: 'Cpu',
      accent: 'orange',
    },
  ],
};

export const EXPERIENCES = [
  {
    id: 'iit-ropar',
    organization: 'Vicharanashala Lab, IIT Ropar',
    role: 'Full Stack Web Developer Intern',
    duration: 'February 2026 – May 2026',
    project: 'Spandan — AI-Powered Classroom Platform',
    highlights: ['3 Input Formats', 'Whisper ASR', 'Open-Source LLMs', 'Role-Based Dashboards'],
    contributions: [
      'Engineered full-stack features for Spandan, an AI-powered classroom platform, using React.js, Node.js, Express.js, and MongoDB.',
      'Built an AI pipeline supporting 3 input formats (voice, text, and PDF) that automatically generates questions using open-source LLMs and Whisper-based speech-to-text.',
      'Implemented real-time transcription and role-based dashboards for teachers and students, connecting React.js components to Node.js/Express.js REST APIs.',
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'OpenAI Whisper', 'Open-Source LLMs'],
  },
  {
    id: 'infosys-springboard',
    organization: 'Infosys Springboard',
    role: 'Full Stack Web Developer Intern',
    duration: 'August 2025 – October 2025',
    project: 'Digital Civic Engagement and Petition Platform',
    highlights: [
      '8+ Secured APIs',
      '2 RBAC Roles',
      '4+ Responsive Modules',
      '50+ Test Entries',
      '25+ Issues Resolved',
    ],
    contributions: [
      'Developed a full-stack Digital Civic Engagement and Petition Platform using React.js, Tailwind CSS, Node.js, Express.js, and MongoDB, implementing role-based access control (RBAC) across 2 user roles and securing 8+ REST API endpoints against unauthorized access.',
      'Built and deployed 4+ responsive web modules integrating Tailwind CSS UI components with structured backend services, handling 50+ test entries.',
      'Managed the codebase using Git branching and pull-request (PR) code reviews to resolve 25+ issues while collaborating with mentors and fellow interns through structured feedback sessions.',
    ],
    stack: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'RBAC', 'Git / PR Reviews'],
  },
];

export const PROJECTS = [
  {
    id: 'spandan',
    title: 'Spandan Platform',
    category: 'AI-Powered Education Platform',
    featured: true,
    image: './images/spandan.png',
    imageWebp: './images/spandan.webp',
    imageAlt: 'Spandan AI-powered classroom platform login and feature overview interface',
    overview:
      'An AI-powered classroom engagement platform built during my internship at Vicharanashala Lab, IIT Ropar, featuring real-time speech-to-text and automated question generation.',
    details:
      'Spandan connects classroom instruction with automated AI workflows. It processes voice, text, and PDF inputs through an open-source LLM pipeline and OpenAI Whisper automatic speech recognition to generate 3 targeted questions per input, powering dedicated teacher dashboards and student interaction portals.',
    features: [
      'Real-time speech-to-text transcription using OpenAI Whisper (ASR)',
      'Multi-format AI pipeline processing voice, text, and PDF inputs',
      'Automatic generation of 3 questions per input via open-source LLMs',
      'Role-based teacher dashboard and student interaction portal',
      'Classroom participation tracking for active learning management',
    ],
    stack: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'OpenAI Whisper',
      'Automatic Speech Recognition',
      'Open-source LLM Models',
    ],
    githubUrl: 'https://github.com/Daameni07/Spandan',
    liveUrl: 'https://spandan-omega.vercel.app',
  },
  {
    id: 'civic-platform',
    title: 'Digital Civic Engagement and Petition Platform',
    category: 'Full Stack Web Application',
    featured: true,
    image: './images/digital.png',
    imageWebp: './images/digital.webp',
    imageAlt: 'Civix Digital Civic Engagement and Petition Platform landing interface',
    overview:
      'A role-based MERN stack civic platform built during my Infosys Springboard internship where citizens create petitions, vote in live polls, and track transparent administrative actions.',
    details:
      'Designed around structured REST APIs and Role-Based Access Control (RBAC) across citizen and admin roles, securing 8+ API endpoints against unauthorized access. Includes live-voting civic polls, petition support workflows, an admin oversight dashboard, and transparency report exports.',
    features: [
      'Online petition creation and citizen support workflows',
      'Live-voting polls for community opinions on civic topics',
      'Role-Based Access Control (RBAC) securing 8+ REST API endpoints',
      'Administrative dashboard to monitor platform records',
      'Exportable transparency reports and responsive Tailwind CSS modules',
    ],
    stack: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB'],
    githubUrl: 'https://github.com/Daameni07/digital-civic-engagement-platform',
    liveUrl: 'https://digital-civic-engagement-platform.vercel.app/',
  },
  {
    id: 'coffee-website',
    title: 'Coffee Website',
    category: 'Responsive Frontend Development',
    featured: false,
    image: './images/coffee.png',
    imageWebp: './images/coffee.webp',
    imageAlt: 'Coffee Website responsive hero section with interactive navigation and ordering call to action',
    overview:
      'A responsive multi-section coffeehouse web experience built with semantic HTML, CSS, and vanilla JavaScript featuring an interactive order placement workflow.',
    details:
      'Crafted as a clean, responsive frontend project without framework overhead. Organizes Home, Menu, Gallery, Testimonials, and Contact sections with smooth navigation and an interactive order modal supporting 6+ beverage and food categories.',
    features: [
      'Responsive multi-section layout (Home, Menu, Gallery, Testimonials, Contact)',
      'Interactive order placement modal with dynamic category selection',
      'Dropdown menu covering 6+ beverage and food categories',
      'Accessible mobile navigation and clean visual hierarchy',
    ],
    stack: ['HTML', 'CSS', 'JavaScript'],
    githubUrl: 'https://github.com/Daameni07/Coffee-Website',
    liveUrl: 'https://daameni07.github.io/Coffee-Website/',
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    title: 'Programming Languages',
    accent: 'orange',
    skills: [
      { name: 'C', iconKey: 'c' },
      { name: 'Python', iconKey: 'python' },
      { name: 'SQL', iconKey: 'sql' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    accent: 'teal',
    skills: [
      { name: 'HTML', iconKey: 'html' },
      { name: 'CSS', iconKey: 'css' },
      { name: 'JavaScript', iconKey: 'javascript' },
      { name: 'Tailwind CSS', iconKey: 'tailwind' },
      { name: 'Responsive Web Design', iconKey: 'responsive' },
    ],
  },
  {
    id: 'fullstack',
    title: 'Full Stack Development',
    accent: 'orange',
    skills: [
      { name: 'React.js', iconKey: 'react' },
      { name: 'Node.js', iconKey: 'node' },
      { name: 'Express.js', iconKey: 'express' },
      { name: 'MongoDB', iconKey: 'mongodb' },
      { name: 'REST API Design', iconKey: 'api' },
    ],
  },
  {
    id: 'ai-llm',
    title: 'AI & LLM Integration',
    accent: 'teal',
    skills: [
      { name: 'Open-source LLM Integration', iconKey: 'llm' },
      { name: 'OpenAI Whisper', iconKey: 'whisper' },
      { name: 'Speech-to-Text', iconKey: 'mic' },
      { name: 'Automatic Question Generation', iconKey: 'qa' },
      { name: 'Multi-format AI Pipelines', iconKey: 'pipeline' },
      { name: 'Voice, Text, and PDF Processing', iconKey: 'files' },
    ],
  },
  {
    id: 'security',
    title: 'Security',
    accent: 'orange',
    skills: [
      { name: 'Role-Based Access Control (RBAC)', iconKey: 'rbac' },
      { name: 'API Security', iconKey: 'lock' },
    ],
  },
  {
    id: 'cs-core',
    title: 'Core Computer Science',
    accent: 'teal',
    skills: [
      { name: 'Data Structures and Algorithms', iconKey: 'dsa' },
      { name: 'Object-Oriented Programming', iconKey: 'oop' },
      { name: 'System Design Fundamentals', iconKey: 'system' },
      { name: 'Database Management Systems', iconKey: 'dbms' },
      { name: 'Operating Systems', iconKey: 'os' },
    ],
  },
  {
    id: 'tools',
    title: 'Development Tools',
    accent: 'orange',
    skills: [
      { name: 'Git', iconKey: 'git' },
      { name: 'GitHub', iconKey: 'github' },
      { name: 'Visual Studio Code', iconKey: 'vscode' },
    ],
  },
];

export const EDUCATION = [
  {
    id: 'btech',
    degree: 'Bachelor of Technology (B.Tech)',
    field: 'Computer Science and Engineering — Artificial Intelligence and Machine Learning',
    institution: 'R.V.R & J.C College of Engineering, Guntur',
    duration: '2023 – 2027',
    scoreLabel: 'CGPA',
    scoreValue: '9.4 / 10',
    minor: 'Minor Course: Full Stack Web Development',
    status: 'Final-year student',
  },
  {
    id: 'intermediate',
    degree: 'Intermediate (Class XII)',
    field: 'Higher Secondary Education',
    institution: 'Sri Chaitanya Junior College',
    duration: '2021 – 2023',
    scoreLabel: 'Percentage',
    scoreValue: '97%',
    minor: null,
    status: 'Completed',
  },
  {
    id: 'ssc',
    degree: 'Secondary School Certificate (SSC)',
    field: 'Secondary Education',
    institution: 'Venkateswara School',
    duration: '2020 – 2021',
    scoreLabel: 'Percentage',
    scoreValue: '99.5%',
    minor: null,
    status: 'Completed',
  },
];

export const CERTIFICATIONS = [
  {
    id: 'infosys-fullstack',
    title: 'Full Stack Web Developer Certification',
    issuer: 'Infosys Springboard',
    category: 'Full Stack Engineering',
    accent: 'orange',
  },
  {
    id: 'infosys-python',
    title: 'Python Developer Certification',
    issuer: 'Infosys Springboard',
    category: 'Programming',
    accent: 'teal',
  },
  {
    id: 'gcp-genai',
    title: 'Generative AI Leader Track',
    issuer: 'Google Cloud Career Launchpad',
    category: 'Generative AI',
    accent: 'teal',
  },
  {
    id: 'aws-cloud',
    title: 'Cloud Foundations',
    issuer: 'AWS Academy Graduate',
    category: 'Cloud Architecture',
    accent: 'orange',
  },
  {
    id: 'oci-ai',
    title: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate',
    issuer: 'Oracle Cloud Infrastructure',
    category: 'Artificial Intelligence',
    accent: 'teal',
  },
];
