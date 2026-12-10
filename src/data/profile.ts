import type { NavItem, ProfileData } from '../types/portfolio';

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', code: '01' },
  { id: 'about', label: 'About', code: '02' },
  { id: 'experience', label: 'Experience', code: '03' },
  { id: 'projects', label: 'Projects', code: '04' },
  { id: 'skills', label: 'Skills', code: '05' },
  { id: 'achievements', label: 'Achievements', code: '06' },
  { id: 'education', label: 'Education', code: '07' },
  { id: 'contact', label: 'Contact', code: '08' },
];

export const PROFILE_DATA: ProfileData = {
  appName: 'KABIL.EXE',
  name: 'Kabil Kumar M',
  role: 'Full Stack Developer',
  headlineStack: ['React.js', 'TypeScript', 'Python', 'FastAPI', 'Go'],
  tagline: 'Building scalable web applications and intelligent digital experiences.',
  experienceYears: '4+ Years of Experience',
  location: 'Chennai, India',
  availabilityLabel: 'ACTIVE // REACHABLE FOR INQUIRIES',
  email: 'kabilkumar.dev@gmail.com',
  linkedinUrl: 'https://linkedin.com/in/kabil-kumar-m-a5a117232',
  resumeCandidates: ['/Kabil_Kumar_M_Resume.pdf', '/resume.pdf'],
  aboutHeading: 'ABOUT ME',
  aboutSubtitle: 'Developer by passion. Problem solver by nature.',
  summary:
    'Full Stack Developer with 4+ years of experience building scalable, high-performance web applications using React.js, Next.js, TypeScript, JavaScript, Python, and FastAPI. Experienced in developing responsive user interfaces, building backend services, integrating RESTful APIs, and delivering end-to-end web application solutions. Skilled in AI-assisted, prompt-driven development using Cursor and Claude to translate feature requirements into code, refine implementations, and support debugging.',
  highlightAreas: [
    {
      id: 'frontend',
      code: 'MOD_01',
      title: 'Frontend Development',
      description:
        'Developing responsive, accessible, and high-performance interfaces using React.js, Next.js, TypeScript, and JavaScript.',
    },
    {
      id: 'backend',
      code: 'MOD_02',
      title: 'Backend Development',
      description:
        'Building reliable backend services and API endpoints using Python, FastAPI, and Go for scalable application workflows.',
    },
    {
      id: 'rest-api',
      code: 'MOD_03',
      title: 'REST API Integration',
      description:
        'Connecting client interfaces with RESTful APIs using clean data contracts, validation, and predictable state handling.',
    },
    {
      id: 'reusable-architecture',
      code: 'MOD_04',
      title: 'Reusable Component Architecture',
      description:
        'Designing modular UI component systems and typed hooks that improve consistency and maintainability across teams.',
    },
    {
      id: 'performance',
      code: 'MOD_05',
      title: 'Performance Optimization',
      description:
        'Optimizing rendering, bundle structure, and UI responsiveness for smooth end-to-end user experiences.',
    },
    {
      id: 'ai-assisted',
      code: 'MOD_06',
      title: 'AI-Assisted Development',
      description:
        'Using Cursor and Claude in prompt-driven workflows to translate requirements into code, refine logic, and debug faster.',
    },
  ],
  profileStats: [
    {
      id: 'years',
      label: 'Experience',
      value: '4+',
      numericTarget: 4,
      suffix: '+ Yrs',
      detail: 'Full Stack Web Engineering',
    },
    {
      id: 'stack',
      label: 'Primary Stack',
      value: '5',
      numericTarget: 5,
      suffix: ' Core',
      detail: 'React, TS, Python, FastAPI, Go',
    },
    {
      id: 'focus',
      label: 'Core Pillars',
      value: '6',
      numericTarget: 6,
      suffix: ' Areas',
      detail: 'UI, APIs, Perf & AI Workflow',
    },
    {
      id: 'ai-workflow',
      label: 'AI Workflow',
      value: '2',
      numericTarget: 2,
      suffix: ' Tools',
      detail: 'Cursor & Claude Assisted',
    },
  ],
};
