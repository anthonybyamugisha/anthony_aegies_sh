import {
  Shield,
  Code,
  Terminal,
  Database,
  BarChart3,
  Wrench,
  Globe,
  Cloud,
  Workflow,
  Brain,
  Smartphone,
  Server,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface SkillGroup {
  title: string;
  icon: LucideIcon;
  items: string[];
}

export interface ExposureArea {
  title: string;
  icon: LucideIcon;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  { title: 'Languages', icon: Code, items: ['Python', 'SQL'] },
  { title: 'Operating Systems', icon: Terminal, items: ['Linux', 'Windows'] },
  {
    title: 'Cybersecurity',
    icon: Shield,
    items: ['SIEM', 'Network Security', 'Threat Detection', 'Incident Response'],
  },
  { title: 'Databases', icon: Database, items: ['MySQL'] },
  { title: 'Data & BI', icon: BarChart3, items: ['Power BI', 'Excel', 'Pandas', 'NumPy'] },
  { title: 'Frameworks', icon: Globe, items: ['Django'] },
  { title: 'Cloud', icon: Cloud, items: ['AWS', 'Azure'] },
  { title: 'Tools', icon: Wrench, items: ['Power Automate', 'Git', 'GitHub', 'VS Code'] },
];

// Broader domains I have worked in or studied alongside my core security focus.
export const exposureAreas: ExposureArea[] = [
  {
    title: 'Machine Learning & AI',
    icon: Brain,
    items: ['Model training', 'Data preprocessing', 'Prediction & evaluation'],
  },
  {
    title: 'Cloud Computing',
    icon: Cloud,
    items: ['AWS', 'Azure'],
  },
  {
    title: 'Mobile App Development',
    icon: Smartphone,
    items: ['Flutter', 'Android'],
  },
  {
    title: 'Backend Development',
    icon: Server,
    items: ['Django', 'Python', 'MySQL'],
  },
  {
    title: 'Data Analysis',
    icon: BarChart3,
    items: ['Excel', 'Power BI', 'Pandas', 'NumPy'],
  },
  {
    title: 'Cybersecurity & SIEM',
    icon: Shield,
    items: ['Wazuh', 'Splunk', 'Threat Detection', 'Incident Response'],
  },
  {
    title: 'Workflow Automation',
    icon: Workflow,
    items: ['Power Automate'],
  },
];

export const skillStats = {
  groups: skillGroups.length,
  tools: skillGroups.reduce((total, group) => total + group.items.length, 0),
  exposureAreas: exposureAreas.length,
};
