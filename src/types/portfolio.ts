export type SectionId =
  | 'home'
  | 'about'
  | 'experience'
  | 'projects'
  | 'skills'
  | 'achievements'
  | 'education'
  | 'contact';

export interface NavItem {
  id: SectionId;
  label: string;
  code: string;
}

export interface ProfileStat {
  id: string;
  label: string;
  value: string;
  numericTarget?: number;
  suffix?: string;
  detail: string;
}

export interface HighlightArea {
  id: string;
  title: string;
  description: string;
  code: string;
}

export interface ProfileData {
  appName: string;
  name: string;
  role: string;
  headlineStack: string[];
  tagline: string;
  experienceYears: string;
  location: string;
  availabilityLabel: string;
  email: string;
  linkedinUrl: string;
  resumeCandidates: string[];
  aboutHeading: string;
  aboutSubtitle: string;
  summary: string;
  highlightAreas: HighlightArea[];
  profileStats: ProfileStat[];
}

export interface ExperienceItem {
  id: string;
  missionCode: string;
  company: string;
  role: string;
  period: string;
  responsibilities: string[];
  technologies: string[];
  accent: 'cyan' | 'purple' | 'blue';
}

export type ProjectVisualVariant = 'nms' | 'loan' | 'lms' | 'cms';

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  description: string;
  keyFeatures: string[];
  technologies: string[];
  accent: 'cyan' | 'purple' | 'blue' | 'magenta';
  visualVariant: ProjectVisualVariant;
}

export type SkillCategoryId =
  | 'all'
  | 'frontend'
  | 'backend'
  | 'ui-styling'
  | 'ai-assisted'
  | 'testing-tools';

export interface SkillCategory {
  id: Exclude<SkillCategoryId, 'all'>;
  code: string;
  title: string;
  subtitle: string;
  accent: 'cyan' | 'purple' | 'magenta' | 'blue';
  skills: string[];
}

export interface AchievementItem {
  id: string;
  code: string;
  metric: string;
  numericTarget?: number;
  suffix?: string;
  title: string;
  description: string;
  icon: 'gauge' | 'zap' | 'activity' | 'plug' | 'users';
  accent: 'cyan' | 'purple' | 'blue' | 'magenta';
}

export interface EducationItem {
  id: string;
  code: string;
  degree: string;
  specialization: string;
  institution: string;
  duration: string;
}

export interface ContactInfo {
  name: string;
  email: string;
  location: string;
  linkedinUrl: string;
  linkedinLabel: string;
}
