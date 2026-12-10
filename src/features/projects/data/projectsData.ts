import type { ProjectItem } from '../../../types/portfolio';

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'nms',
    code: 'PRJ_01 // TELEMETRY_CORE',
    title: 'Network Management System (NMS)',
    description:
      'A network monitoring platform for managing and visualizing network device health, status, and performance.',
    keyFeatures: [
      'Real-time network monitoring dashboards.',
      'Device management and monitoring workflows.',
      'Network KPI and traffic analytics.',
      'Backend integration with Python/FastAPI.',
      'Device Manager and Go-based Config Manager with CLI.',
    ],
    technologies: ['React.js', 'TypeScript', 'Python', 'FastAPI', 'Go', 'Chart.js', 'REST APIs'],
    accent: 'cyan',
    visualVariant: 'nms',
  },
  {
    id: 'loan-platform',
    code: 'PRJ_02 // FINFLOW_PORTAL',
    title: 'Loan Application Platform',
    description:
      'A platform for managing loan applications and tracking application progress.',
    keyFeatures: [
      'Responsive application forms.',
      'Multi-step form validation.',
      'REST API integration.',
      'Application tracking interfaces.',
    ],
    technologies: ['React.js', 'TypeScript', 'Axios', 'REST APIs', 'Ant Design'],
    accent: 'purple',
    visualVariant: 'loan',
  },
  {
    id: 'lms',
    code: 'PRJ_03 // EDU_MATRIX',
    title: 'Learning Management System (LMS)',
    description:
      'An educational platform for managing and delivering learning-related content.',
    keyFeatures: [
      'Reusable UI components.',
      'Responsive application interfaces.',
      'API integration.',
      'Dynamic content presentation.',
    ],
    technologies: ['React.js', 'Next.js', 'TypeScript', 'Redux', 'REST APIs', 'GraphQL'],
    accent: 'blue',
    visualVariant: 'lms',
  },
  {
    id: 'cms',
    code: 'PRJ_04 // CONTENT_ENGINE',
    title: 'Content Management System (CMS)',
    description:
      'A content management application with dynamic content presentation and reusable frontend architecture.',
    keyFeatures: [
      'Modular frontend components.',
      'Dynamic content interfaces.',
      'API integrations.',
      'Responsive layouts.',
    ],
    technologies: ['React.js', 'Next.js', 'TypeScript', 'REST APIs', 'GraphQL'],
    accent: 'magenta',
    visualVariant: 'cms',
  },
];
