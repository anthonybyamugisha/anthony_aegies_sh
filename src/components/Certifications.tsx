import { useMemo, useState } from 'react';
import { Award, FileCheck2, FileText, Clock3, CalendarDays, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';
import { certifications, timelineStats } from '../config/certifications.data';
import type { Certification } from '../config/certifications.data';

const statusClass: Record<string, string> = {
  CERTIFIED: 'text-neon border-neon/50',
  COMPLETED: 'text-neon/80 border-neon/40',
  'IN PROGRESS': 'text-amber-400/80 border-amber-400/40',
  PLANNED: 'text-gray-600 border-base-400',
};

interface CertificationsProps {
  limit?: number;
  showFilters?: boolean;
  index?: string;
}

type StatusFilter = 'ALL' | 'CERTIFICATIONS' | 'COURSES' | 'IN PROGRESS' | 'PLANNED';

const FILTERS: { value: StatusFilter; label: string }[] = [
  { value: 'ALL', label: 'all' },
  { value: 'CERTIFICATIONS', label: 'certifications' },
  { value: 'COURSES', label: 'courses' },
  { value: 'IN PROGRESS', label: 'in progress' },
  { value: 'PLANNED', label: 'planned' },
];

const matchesFilter = (cert: Certification, filter: StatusFilter) => {
  if (filter === 'ALL') return true;
  if (filter === 'CERTIFICATIONS') return cert.kind === 'certification';
  if (filter === 'COURSES') return cert.kind === 'course';
  return cert.status === filter;
};

const GROUPS: { kind: Certification['kind']; label: string }[] = [
  { kind: 'certification', label: 'Certifications' },
  { kind: 'course', label: 'Courses completed' },
];

const Certifications = ({ limit, showFilters = false, index = '04' }: CertificationsProps) => {
  const [active, setActive] = useState<StatusFilter>('ALL');

  const matched = useMemo(
    () => certifications.filter((cert) => matchesFilter(cert, active)),
    [active]
  );

  const shown = limit ? matched.slice(0, limit) : matched;
  const hiddenCount = matched.length - shown.length;

  const shownGroups = GROUPS.map((group) => ({
    ...group,
    items: shown.filter((cert) => cert.kind === group.kind),
  })).filter((group) => group.items.length > 0);

  return (
    <section id="certs" className="py-16 sm:py-24">
      <div className="px-6 sm:px-9">
        <div className="mx-auto max-w-5xl">
          <SectionHeading
            index={index}
            title="Certifications"
            icon={Award}
            subtitle="Vendor certifications and exam progress, separated from completed courses."
            action={
              <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-gray-600 tabular-nums">
                <span>
                  <span className="text-neon">{timelineStats.certified}</span> certified
                </span>
                <span>
                  <span className="text-neon">{timelineStats.coursesCompleted}</span> courses
                </span>
                <span>
                  <span className="text-neon">{timelineStats.certifications}</span> tracked
                </span>
              </div>
            }
          />

          {showFilters && (
            <div className="mb-8 sm:mb-10 flex flex-wrap gap-2">
              {FILTERS.map((filter) => {
                const isActive = active === filter.value;
                const count = certifications.filter((cert) => matchesFilter(cert, filter.value)).length;

                return (
                  <button
                    key={filter.value}
                    type="button"
                    onClick={() => setActive(filter.value)}
                    aria-pressed={isActive}
                    className={`inline-flex min-h-[44px] sm:min-h-0 items-center px-3.5 py-2 sm:py-1.5 text-[11px] tracking-wide border transition-all duration-300 ${
                      isActive
                        ? 'bg-neon text-black border-neon font-semibold shadow-neon'
                        : 'bg-base-800 text-gray-500 border-neon/15 hover:text-neon hover:border-neon/50'
                    }`}
                  >
                    {filter.label}
                    <span className="ml-1.5 tabular-nums opacity-60">{count}</span>
                  </button>
                );
              })}
            </div>
          )}

          <div className="space-y-10 sm:space-y-12">
            {shownGroups.map((group) => (
              <div key={group.kind}>
                <div className="mb-4 flex items-center gap-3">
                  <p className="hud-label">// {group.label.toLowerCase()}</p>
                  <span className="text-[11px] text-gray-700 tabular-nums">{group.items.length}</span>
                </div>

                <div className="grid md:grid-cols-2 gap-5 sm:gap-6">
                  {group.items.map((certification, i) => {
                    const hasCredential = Boolean(
                      certification.credentialUrl || certification.pdfUrl
                    );
                    return (
                      <Reveal key={certification.name} delay={i * 0.08}>
                        <div className="hud-panel hud-panel-hover p-5 sm:p-6 h-full flex flex-col">
                          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4 mb-4">
                            <div>
                              <h3 className="text-gray-100 font-semibold leading-snug">
                                {certification.name}
                              </h3>
                              <p className="text-xs text-gray-600 mt-1">
                                {certification.issuer}
                                {certification.code && ` / ${certification.code}`}
                              </p>
                            </div>
                            <span
                              className={`shrink-0 self-start text-[9px] tracking-[0.15em] px-2 py-1 border ${
                                statusClass[certification.status] ?? statusClass.PLANNED
                              }`}
                            >
                              {certification.status}
                            </span>
                          </div>

                          <ul className="space-y-1.5 mb-5 flex-1">
                            {certification.focus.map((item) => (
                              <li key={item} className="flex items-start gap-2 text-xs text-gray-500">
                                <span className="text-neon/60">&gt;</span>
                                {item}
                              </li>
                            ))}
                          </ul>

                          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-4 border-t border-neon/10 text-[11px] text-gray-600">
                            <span className="flex items-center gap-1.5">
                              <CalendarDays className="w-3.5 h-3.5" strokeWidth={1.5} />
                              {certification.year}
                            </span>
                            {certification.status === 'IN PROGRESS' ? (
                              <span className="flex items-center gap-1.5">
                                <Clock3 className="w-3.5 h-3.5" strokeWidth={1.5} />
                                in progress
                              </span>
                            ) : certification.status === 'PLANNED' ? (
                              <span className="flex items-center gap-1.5">
                                <Clock3 className="w-3.5 h-3.5" strokeWidth={1.5} />
                                planned
                              </span>
                            ) : hasCredential ? (
                              <span className="flex items-center gap-1.5 text-neon/80">
                                <FileCheck2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                                verified
                              </span>
                            ) : null}
                            {certification.pdfUrl && (
                              <a
                                href={certification.pdfUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex items-center gap-1.5 text-neon/80 transition-colors hover:text-neon"
                              >
                                <FileText className="w-3.5 h-3.5" strokeWidth={1.5} />
                                view certificate
                              </a>
                            )}
                            {certification.credentialUrl && (
                              <a
                                href={certification.credentialUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group ml-auto flex items-center gap-1.5 text-neon/80 transition-colors hover:text-neon"
                              >
                                show credential
                                <ArrowUpRight
                                  className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                  strokeWidth={1.5}
                                />
                              </a>
                            )}
                          </div>
                        </div>
                      </Reveal>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {shown.length === 0 && (
            <div className="hud-panel p-12 text-center">
              <p className="text-neon text-xs mb-2">&gt;_ no records</p>
              <p className="text-sm text-gray-600">Nothing filed under this filter yet.</p>
            </div>
          )}

          {hiddenCount > 0 && (
            <Reveal delay={0.16}>
              <div className="mt-8 sm:mt-10 flex flex-col items-center gap-3">
                <Link
                  to="/certs"
                  className="group inline-flex min-h-[44px] sm:min-h-0 items-center gap-2 border border-neon/40 px-5 py-2.5 text-center text-xs uppercase tracking-wide text-neon transition-all duration-300 hover:border-neon hover:bg-neon/10 hover:shadow-neon"
                >
                  view all {certifications.length} certifications &amp; courses
                  <ArrowUpRight
                    className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={1.75}
                  />
                </Link>
                <p className="text-[11px] text-gray-700 tabular-nums">
                  +{hiddenCount} more on the certs page
                </p>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
