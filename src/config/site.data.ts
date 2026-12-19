import {
  Github,
  Linkedin,
  Mail,
  Phone,
  MessageCircle,
  FolderGit2,
  Trophy,
  Download,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
  icon: LucideIcon;
}

export interface HeroCta {
  label: string;
  to: string;
  href?: string;
  icon: LucideIcon;
  variant: 'primary' | 'outline' | 'muted';
}

export interface ContactChannel {
  id: string;
  label: string;
  value: string;
  href: string;
  icon: LucideIcon;
}

const WHATSAPP_NUMBER = '+256 748161708';

export const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, '')}`;

export const site = {
  name: 'Anthony Byamugisha',
  firstName: 'Anthony',
  username: 'anthony',
  brand: 'Anthony Aegies',
  role: 'Computer Science Student',
  headline: 'Computer Science, Makerere University · Security, data and software',
  headlineSubline:
    "Final-year student with First Class standing. I've worked in information security at Centenary Bank, built Power BI reporting, trained machine-learning models and built full-stack Android and Django apps. Looking for a graduate trainee role across technology, data and risk.",
  greeting: "Hello, I'm",
  tagline: 'Detecting threats, hunting through logs, and turning raw data into decisions.',
  status: 'ONLINE',
  systemStatus: 'SECURE',
  availability: 'Available for opportunities',
  siteUrl: '',
  location: 'Kampala, Uganda',
  email: 'byamugishanthony@gmail.com',
  phone: '',
  whatsapp: WHATSAPP_NUMBER,
  resumeUrl: '',
  // Served from public/ rather than imported, so the URL is stable and the
  // browser can discover it from the preload in index.html without waiting for
  // the JS bundle to execute. Kept in sync with the preload's imagesrcset.
  avatarUrl: '/portifolio_image.jpg',
  bio: "I'm a final-year Computer Science student at Makerere University with a focus on cybersecurity. Most of my time goes into security operations, threat detection and SIEM log analysis, breaking noisy data down until the real signal shows up. I also use Power BI to turn that data into clear dashboards that make findings easy to act on.",
  focus: [
    'Cybersecurity',
    'Security Operations (SOC)',
    'Threat Detection & Incident Response',
    'SIEM & Log Analysis',
    'Network Security',
    'Power BI & Data Visualization',
  ],
  otherFocus: ['Cloud Security', 'AI Security'],
  strengths: [
    'Security Analysis',
    'Threat Investigation',
    'Analytical Problem Solving',
    'Data Analysis',
    'Data-driven Decision Making',
    'Quick Learner',
    'Team Player',
    'Cross-functional Collaboration',
    'Power BI',
    'Power Automate',
  ],
  currentlyLearning: [
    'SIEM',
    'Threat Hunting',
    'Digital Forensics',
    'Applied AI for Cybersecurity',
    'Cryptology And Coding Theory',
    'Active Directory',
  ],
  cloudTrack: {
    parent: 'Cloud Computing',
    branches: ['AWS', 'Azure'],
  },
  socials: [
    {
      label: 'GitHub',
      handle: '@anthonybyamugisha',
      href: 'https://github.com/anthonybyamugisha',
      icon: Github,
    },
    {
      label: 'LinkedIn',
      handle: '/in/anthonybyamugisha',
      href: 'https://www.linkedin.com/in/anthonybyamugisha/',
      icon: Linkedin,
    },
    {
      label: 'Email',
      handle: 'byamugishanthony@gmail.com',
      href: 'mailto:byamugishanthony@gmail.com',
      icon: Mail,
    },
    {
      label: 'WhatsApp',
      handle: WHATSAPP_NUMBER,
      href: whatsappHref,
      icon: MessageCircle,
    },
  ] satisfies SocialLink[],
};

export const activeSocials = site.socials.filter((social) => social.href !== '');

const findSocial = (label: string) => site.socials.find((social) => social.label === label);

const stripProtocol = (href: string) => href.replace(/^https?:\/\//, '').replace(/\/+$/, '');

const github = findSocial('GitHub');
const linkedin = findSocial('LinkedIn');
const whatsapp = findSocial('WhatsApp');

export const contactChannels: ContactChannel[] = [
  ...(site.email
    ? [
        {
          id: 'email',
          label: 'Email',
          value: site.email,
          href: `mailto:${site.email}`,
          icon: Mail,
        },
      ]
    : []),
  ...(github
    ? [
        {
          id: 'github',
          label: 'GitHub',
          value: stripProtocol(github.href),
          href: github.href,
          icon: github.icon,
        },
      ]
    : []),
  ...(linkedin
    ? [
        {
          id: 'linkedin',
          label: 'LinkedIn',
          value: stripProtocol(linkedin.href),
          href: linkedin.href,
          icon: linkedin.icon,
        },
      ]
    : []),
  ...(whatsapp
    ? [
        {
          id: 'whatsapp',
          label: 'WhatsApp',
          value: site.whatsapp,
          href: whatsapp.href,
          icon: whatsapp.icon,
        },
      ]
    : []),
  ...(site.phone
    ? [
        {
          id: 'phone',
          label: 'Phone',
          value: site.phone,
          href: `tel:${site.phone.replace(/\s+/g, '')}`,
          icon: Phone,
        },
      ]
    : []),
];

export const hasResume = site.resumeUrl !== '';

export const hasAvatar = site.avatarUrl !== '';

export const heroCtas: HeroCta[] = [
  { label: 'View Projects', to: '/projects', icon: FolderGit2, variant: 'primary' },
  hasResume
    ? { label: 'Download Resume', to: '', href: site.resumeUrl, icon: Download, variant: 'outline' }
    : { label: 'View Achievements', to: '/achievements', icon: Trophy, variant: 'outline' },
  { label: 'Get in Touch', to: '/contact', icon: Mail, variant: 'muted' },
];
