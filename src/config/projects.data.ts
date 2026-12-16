import { BarChart3, Building2, ShieldAlert, ShieldCheck } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface Project {
  title: string;
  description: string;
  icon: LucideIcon;
  tags: string[];
  github: string;
  demo: string;
}

export const projects: Project[] = [
  {
    title: 'SIEM Home Lab',
    description:
      'Wazuh SIEM home lab with the indexer deployed on AWS and the Wazuh agent running on my laptop, used for log monitoring and threat detection practice.',
    icon: ShieldCheck,
    tags: ['SIEM', 'Wazuh', 'AWS', 'Threat Detection', 'Home Lab'],
    github: '',
    demo: '',
  },
  {
    title: 'System Vulnerability Tracker',
    description:
      'Developed Power BI dashboard pages for high level vulnerability monitoring. The different pages used general status categories, severity levels, cards, charts, slicers, and tables to support monitoring without exposing confidential vulnerability records.',
    icon: ShieldAlert,
    tags: ['Power BI', 'Dashboards', 'Vulnerability Management', 'Data Analysis'],
    github: '',
    demo: '',
  },
  {
    title: 'AutoInsight',
    description:
      'Business Intelligence platform for automated analytics, reporting, and data quality insights.',
    icon: BarChart3,
    tags: ['Business Intelligence', 'Data Analysis', 'Automation'],
    github: '',
    demo: '',
  },
  {
    title: 'Banking Power BI Dashboards',
    description:
      'Interactive Power BI dashboards for executive reporting, CIB/RIB analytics, and channel performance.',
    icon: Building2,
    tags: ['Business Intelligence', 'Power BI', 'Data Analysis'],
    github: '',
    demo: '',
  },
];

export const allTags: string[] = Array.from(
  new Set(projects.flatMap((project) => project.tags)),
).sort();
