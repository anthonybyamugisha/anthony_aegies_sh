import { GraduationCap, Lightbulb, Medal, PenLine, Trophy } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface Achievement {
  title: string;
  description: string;
  institution: string;
  year?: string;
  highlight?: string;
  icon?: LucideIcon;
}

export interface AchievementCategory {
  id: string;
  title: string;
  subtitle?: string;
  icon: LucideIcon;
  items: Achievement[];
}

export const achievementCategories: AchievementCategory[] = [
  {
    id: 'academic',
    title: 'Academic Awards and Achievements',
    subtitle: 'Recognition earned through academic performance and examination results.',
    icon: GraduationCap,
    items: [
      {
        title: 'Best Student Overall Award',
        description:
          'Recognized as the Best Student Overall in the Uganda Advanced Certificate of Education (UACE) examinations at Buddo S.S. Scored the maximum 20/20 points (all Distinctions). Earned the prestigious title of "Achiever", an honor reserved exclusively for students attaining the highest academic distinction at Buddo S.S. Featured among the top students in Uganda (New Vision, March 2024).',
        institution: 'Buddo Secondary School',
        year: '2023',
        highlight: '20/20 points',
        icon: Trophy,
      },
      {
        title: 'Outstanding Academic Performance Award',
        description:
          'Recognized as the Best Student Overall at Mwizi Secondary School in the Uganda Certificate of Education (UCE) examinations. Scored 14 aggregates in 8 subjects, the highest performance in the school and across the county. Ranked 2nd in Rwampara District.',
        institution: 'Mwizi Secondary School',
        year: '2020',
        highlight: '14 aggregates',
        icon: Medal,
      },
    ],
  },
  {
    id: 'essay-competitions',
    title: 'Essay Competitions and Recognition',
    subtitle: 'National essay competitions where technology takes part.',
    icon: Lightbulb,
    items: [
      {
        title: 'Way Forward Youth Africa Essay Competition',
        description:
          'Secured 1st place with 95% in the competition themed "Tobacco Taxation: Pathways to a Tobacco-Free Uganda." My essay, "Tobacco Taxation as a Tool for Reducing Consumption and Generating Public Health Revenue in Uganda," approached tobacco taxation from a computer science perspective, exploring how data analysis, digital systems and machine learning can support smarter tax policy, predict behaviour and strengthen public health.',
        institution: 'Way Forward Youth Africa',
        highlight: '1st place · 95%',
        icon: Trophy,
      },
      {
        title: 'Step Up Essay Competition',
        description:
          'Awarded Second Runner-Up for an essay envisioning computer science as a bridge between innovation and humanity. The work explored how IoT, GIS, digital financing and data can drive Uganda\'s transition to clean cooking in refugee settlements, positioning technology as a catalyst for dignity, resilience and sustainable transformation.',
        institution: 'STEPUP Standard Limited',
        highlight: 'Second Runner-Up',
        icon: PenLine,
      },
    ],
  },
];

export const achievementStats = {
  categories: achievementCategories.length,
  total: achievementCategories.reduce((sum, category) => sum + category.items.length, 0),
};
