export interface QuickInfoCard {
  label: string;
  value: string;
  detail?: string;
  iconName?: string;
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  problemStatement: string;
  whatIBuilt: string;
  categories: string[];
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  highlights: string[];
  isConfirmed: boolean;
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: {
    name: string;
    focus?: string;
  }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  isCurrent?: boolean;
  description: string;
  responsibilities: string[];
  technologies?: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  category: 'Hackathons' | 'Certifications' | 'Competitions' | 'Recognitions';
  issuer: string;
  date: string;
  description: string;
  badge?: string;
}

export interface CurrentlyBuildingItem {
  id: string;
  title: string;
  status: 'In Active Development' | 'Architecture & Design' | 'Research & Exploration';
  description: string;
  focusArea: string;
  technologies: string[];
}

export interface PortfolioData {
  personal: {
    name: string;
    headline: string;
    roles: string[];
    location: string;
    country: string;
    statement: string;
    aboutDescription: string[];
    quickInfo: QuickInfoCard[];
    availability: {
      status: string;
      openFor: string;
    };
  };
  socials: {
    github: string;
    linkedin: string;
    email: string;
  };
  projects: Project[];
  skills: SkillCategory[];
  experience: ExperienceItem[];
  achievements: AchievementItem[];
  currentlyBuilding: CurrentlyBuildingItem[];
}
