import type { AchievementItem } from '../../../types/portfolio';

export const ACHIEVEMENTS_DATA: AchievementItem[] = [
  {
    id: 'monitoring-reduction',
    code: 'ACH_01 // AUTOMATION',
    metric: '60%+',
    numericTarget: 60,
    suffix: '%+',
    title: '60%+ Reduction in Manual Monitoring',
    description:
      'Helped reduce manual monitoring effort by more than 60% through the Network Management System developed at PALC Networks.',
    icon: 'activity',
    accent: 'cyan',
  },
  {
    id: 'ui-efficiency',
    code: 'ACH_02 // ARCHITECTURE',
    metric: '40%',
    numericTarget: 40,
    suffix: '%',
    title: '40% Faster UI Feature Development',
    description:
      'Improved frontend development efficiency by approximately 40% through reusable React components and modular architecture.',
    icon: 'zap',
    accent: 'purple',
  },
  {
    id: 'dashboard-performance',
    code: 'ACH_03 // PERFORMANCE',
    metric: '35%',
    numericTarget: 35,
    suffix: '%',
    title: '35% Dashboard Performance Improvement',
    description: 'Improved dashboard loading performance by approximately 35%.',
    icon: 'gauge',
    accent: 'blue',
  },
  {
    id: 'api-integrations',
    code: 'ACH_04 // CONNECTIVITY',
    metric: '10+',
    numericTarget: 10,
    suffix: '+',
    title: '10+ API Integrations',
    description:
      'Integrated more than 10 third-party REST APIs and GraphQL endpoints across LMS, CMS, and other application platforms.',
    icon: 'plug',
    accent: 'magenta',
  },
  {
    id: 'team-mentoring',
    code: 'ACH_05 // COLLABORATION',
    metric: 'MENTOR',
    title: 'Team Collaboration and Mentoring',
    description:
      'Supported junior developers through mentoring, code reviews, and clean coding practices.',
    icon: 'users',
    accent: 'cyan',
  },
];
