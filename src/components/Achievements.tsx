import {
  Award,
  CalendarDays,
  School,
  Trophy,
} from 'lucide-react';
import SectionHeading from './ui/SectionHeading';
import SectionNav from './ui/SectionNav';
import Reveal from './ui/Reveal';
import {
  achievementCategories,
  achievementStats,
} from '../config/achievements.data';

interface AchievementsProps {
  index?: string;
}

const Achievements = ({ index = '05' }: AchievementsProps) => {
  return (
    <section id="achievements" className="py-16 sm:py-24">
      <div className="px-6 sm:px-9">
        <div className="mx-auto max-w-5xl">
          <SectionHeading
            index={index}
            title="Achievements"
            icon={Trophy}
            subtitle="Awards, honors and recognition earned along the way."
            action={
              <p className="text-xs text-gray-600 tabular-nums">
                <span className="text-neon">{achievementStats.total}</span> recorded
              </p>
            }
          />

          <div className="space-y-10 sm:space-y-16">
            {achievementCategories.map((category, categoryIndex) => {
              const CategoryIcon = category.icon;
              return (
                <div key={category.id} id={category.id}>
                  <Reveal>
                    <div className="mb-5 sm:mb-6 flex items-start gap-3">
                      <CategoryIcon
                        className="mt-1 w-4 h-4 shrink-0 text-neon/70"
                        strokeWidth={1.5}
                      />
                      <div>
                        <p className="flex items-center gap-2 text-xs text-gray-600">
                          <span className="text-neon/70">
                            /{String(categoryIndex + 1).padStart(2, '0')}
                          </span>
                          <span className="w-6 h-px bg-neon/40" />
                        </p>
                        <h3 className="mt-1 text-xl font-semibold text-gray-100 tracking-tight">
                          {category.title}
                        </h3>
                        {category.subtitle && (
                          <p className="mt-1 max-w-2xl text-sm text-gray-500">
                            {category.subtitle}
                          </p>
                        )}
                      </div>
                    </div>
                  </Reveal>

                  <div className="grid md:grid-cols-2 gap-5 sm:gap-6">
                    {category.items.map((achievement, i) => {
                      const Icon = achievement.icon ?? Award;
                      return (
                        <Reveal key={achievement.title} delay={i * 0.08}>
                          <article className="hud-panel hud-panel-hover flex h-full flex-col p-5 sm:p-6">
                            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4 mb-4">
                              <div className="flex items-start gap-3 min-w-0">
                                <Icon
                                  className="mt-1 w-4 h-4 shrink-0 text-neon/70"
                                  strokeWidth={1.5}
                                />
                                <h4 className="text-gray-100 font-semibold leading-snug">
                                  {achievement.title}
                                </h4>
                              </div>
                              {achievement.highlight && (
                                <span className="shrink-0 self-start border border-neon/40 px-2 py-1 text-[10px] tracking-[0.12em] text-neon">
                                  {achievement.highlight}
                                </span>
                              )}
                            </div>

                            <p className="flex-1 text-sm text-gray-500 leading-relaxed">
                              {achievement.description}
                            </p>

                            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-neon/10 pt-4 text-[11px] text-gray-600">
                              <span className="flex items-center gap-1.5">
                                <School className="w-3.5 h-3.5" strokeWidth={1.5} />
                                {achievement.institution}
                              </span>
                              {achievement.year && (
                                <span className="flex items-center gap-1.5 tabular-nums">
                                  <CalendarDays className="w-3.5 h-3.5" strokeWidth={1.5} />
                                  {achievement.year}
                                </span>
                              )}
                            </div>
                          </article>
                        </Reveal>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-10 sm:mt-12">
            <SectionNav
              prev={{ label: 'Home', to: '/' }}
              next={{ label: 'Experience', to: '/experience' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
