import type { ElementType } from 'react';

export interface ExperienceItem {
  title: string;
  company: string;
  companyUrl?: string;
  via?: string;
  location: string;
  period: string;
  highlights: string[];
  tags: string[];
  current?: boolean;
}

export interface Project {
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  icon: ElementType;
  iconColor: string;
  link?: string;
  featured?: boolean;
  id?: string;
}

export interface ProjectFact {
  label: string;
  value: string;
}
