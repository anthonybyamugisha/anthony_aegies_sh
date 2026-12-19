import { Briefcase, CalendarDays, MapPin } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';
import { experience } from '../config/certifications.data';

interface ExperienceProps {
  index?: string;
}

const Experience = ({ index = '01.1' }: ExperienceProps) => {
  return (
    <>
      <SectionHeading
        index={index}
        title="Experience"
        icon={Briefcase}
        subtitle="Roles I have worked in, and what I was responsible for."
      />

      <div className="grid md:grid-cols-2 gap-5 sm:gap-6">
        {experience.map((entry, cardIndex) => {
          const Icon = entry.icon;
          return (
            <Reveal key={entry.title} delay={cardIndex * 0.08}>
              <div className="hud-panel hud-panel-hover flex h-full flex-col p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <Icon
                      className="mt-1 w-4 h-4 shrink-0 text-neon/70"
                      strokeWidth={1.5}
                    />
                    <div className="min-w-0">
                      <h3 className="text-gray-100 font-semibold leading-snug">
                        {entry.title}
                      </h3>
                      <p className="mt-0.5 text-sm text-gray-500">
                        {entry.organization}
                      </p>
                    </div>
                  </div>

                  <span className="shrink-0 border border-neon/20 px-1.5 py-0.5 text-[9px] tracking-[0.15em] text-neon/70">
                    {entry.type}
                  </span>
                </div>

                <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-gray-600">
                  <span className="flex items-center gap-1.5">
                    <CalendarDays
                      className="w-3.5 h-3.5 shrink-0"
                      strokeWidth={1.5}
                    />
                    {entry.period} &middot; {entry.duration}
                  </span>
                  <span className="text-gray-700">|</span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
                    {entry.location} &middot; {entry.mode}
                  </span>
                </p>

                {entry.description && (
                  <p className="mt-4 flex-1 text-sm text-gray-600 leading-relaxed">
                    {entry.description}
                  </p>
                )}

                {entry.highlights && entry.highlights.length > 0 && (
                  <ul className="mt-4 flex-1 space-y-2">
                    {entry.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-sm text-gray-500 leading-relaxed"
                      >
                        <span className="mt-0.5 text-neon">&gt;</span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-neon/10 pt-4">
                  {entry.skills.map((skill) => (
                    <span key={skill} className="tag">
                      {skill}
                    </span>
                  ))}
                  {entry.skillsNote && (
                    <span className="tag text-gray-600">{entry.skillsNote}</span>
                  )}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </>
  );
};

export default Experience;
