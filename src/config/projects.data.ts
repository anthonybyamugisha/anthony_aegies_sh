import { BarChart3, Building2, ShieldAlert, ShieldCheck } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface ProjectCaseStudy {
  context: string;
  problem: string;
  approach: string[];
  tools: string[];
  outcome: string;
  privacyNote?: string;
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  icon: LucideIcon;
  tags: string[];
  github: string;
  demo: string;
  confidential?: boolean;
  detailsOnRequest?: boolean;
  caseStudy: ProjectCaseStudy;
}

export const projects: Project[] = [
  {
    slug: 'siem-home-lab',
    title: 'SIEM Home Lab',
    description:
      'Wazuh SIEM home lab with the indexer deployed on AWS and the Wazuh agent running on my laptop, used for log monitoring and threat detection practice.',
    icon: ShieldCheck,
    tags: ['SIEM', 'Wazuh', 'AWS', 'Threat Detection', 'Home Lab'],
    github: '',
    demo: '',
    caseStudy: {
      context:
        'A self-hosted Wazuh SIEM lab built to practise log monitoring and threat detection outside the classroom.',
      problem:
        'I wanted hands-on experience running a SIEM end to end — from collecting endpoint logs to reading alerts — rather than only studying the theory.',
      approach: [
        'Deployed the Wazuh indexer on AWS to host the SIEM backend.',
        'Ran the Wazuh agent on my laptop to forward endpoint logs into the lab.',
        'Used the SIEM for log monitoring and threat detection practice.',
      ],
      tools: ['Wazuh', 'AWS', 'Log analysis', 'Threat detection'],
      outcome:
        'The lab is my working environment for practising alert triage, log investigation and explaining detection findings clearly.',
    },
  },
  {
    slug: 'system-vulnerability-tracker',
    title: 'System Vulnerability Tracker',
    description:
      'Developed Power BI dashboard pages for high level vulnerability monitoring. The different pages used general status categories, severity levels, cards, charts, slicers, and tables to support monitoring without exposing confidential vulnerability records.',
    icon: ShieldAlert,
    tags: ['Power BI', 'Dashboards', 'Vulnerability Management', 'Data Analysis'],
    github: '',
    demo: '',
    confidential: true,
    caseStudy: {
      context:
        'Power BI reporting built during my information security assurance internship at Centenary Bank.',
      problem:
        'The information security team needed high-level visibility of vulnerabilities without exposing confidential vulnerability records.',
      approach: [
        'Built Power BI dashboard pages for high-level vulnerability monitoring.',
        'Used general status categories and severity levels instead of raw confidential records.',
        'Supported monitoring with cards, charts, slicers and tables.',
      ],
      tools: ['Power BI', 'Dashboards', 'Vulnerability Management', 'Data Analysis'],
      outcome:
        'The dashboards gave the team a way to monitor vulnerability status and severity without exposing sensitive records.',
      privacyNote:
        'Source data and dashboards are confidential. Rebuilt screenshots with dummy data or a walkthrough can be shared on request.',
    },
  },
  {
    slug: 'autoinsight',
    title: 'AutoInsight',
    description:
      'Business Intelligence platform for automated analytics, reporting, and data quality insights.',
    icon: BarChart3,
    tags: ['Business Intelligence', 'Data Analysis', 'Automation'],
    github: '',
    demo: '',
    detailsOnRequest: true,
    caseStudy: {
      context:
        'A Business Intelligence platform project focused on automated analytics, reporting and data quality insights.',
      problem:
        'Reporting workflows often need manual assembly and repeated data-quality checks before insights are ready to use.',
      approach: [
        'Designed AutoInsight as a BI platform for automated analytics, reporting and data quality insights.',
        'Focused on surfacing data-quality signals alongside reports so decisions rest on reliable data.',
      ],
      tools: ['Business Intelligence', 'Data Analysis', 'Automation'],
      outcome:
        'AutoInsight explores how BI reporting and data-quality insight generation can be automated in one platform.',
    },
  },
  {
    slug: 'banking-power-bi-dashboards',
    title: 'Banking Power BI Dashboards',
    description:
      'Interactive Power BI dashboards for executive reporting, CIB/RIB analytics, and channel performance.',
    icon: Building2,
    tags: ['Business Intelligence', 'Power BI', 'Data Analysis'],
    github: '',
    demo: '',
    confidential: true,
    caseStudy: {
      context:
        'Interactive Power BI dashboards for executive reporting, CIB/RIB analytics, and channel performance.',
      problem:
        'Banking stakeholders needed clear, interactive views of executive, CIB/RIB and channel performance.',
      approach: [
        'Built interactive Power BI dashboards for executive reporting.',
        'Developed CIB/RIB analytics and channel performance views.',
        'Combined multiple banking perspectives into a single reporting experience.',
      ],
      tools: ['Power BI', 'Business Intelligence', 'Data Analysis'],
      outcome:
        'The dashboards make executive, CIB/RIB and channel performance easier to explore and act on.',
      privacyNote:
        'Banking data and dashboards are confidential. Rebuilt screenshots with dummy data or a walkthrough can be shared on request.',
    },
  },
];

export const allTags: string[] = Array.from(
  new Set(projects.flatMap((project) => project.tags)),
).sort();

export const findProjectBySlug = (slug?: string) =>
  projects.find((project) => project.slug === slug);
