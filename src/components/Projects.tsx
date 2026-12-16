import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, FolderGit2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProjectCard from './ui/ProjectCard';
import Reveal from './ui/Reveal';
import { projects, allTags } from '../config/projects.data';

interface ProjectsProps {
  limit?: number;
  showFilters?: boolean;
  showHeading?: boolean;
  showViewAll?: boolean;
  index?: string;
}

const ALL = 'all';

const Projects = ({
  limit,
  showFilters = false,
  showHeading = true,
  showViewAll = false,
  index = '02',
}: ProjectsProps) => {
  const [activeTag, setActiveTag] = useState(ALL);

  const tags = useMemo(() => [ALL, ...allTags], []);

  const matched = useMemo(
    () =>
      activeTag === ALL
        ? projects
        : projects.filter((project) => project.tags.includes(activeTag)),
    [activeTag],
  );

  const filtered = limit ? matched.slice(0, limit) : matched;
  const hiddenCount = showViewAll ? matched.length - filtered.length : 0;

  return (
    <section id="projects" className="py-16 sm:py-24">
      <div className="px-6 sm:px-9">
        <div className="mx-auto max-w-5xl">
          {showHeading && (
            <div className="flex flex-col items-start gap-2 border-b border-neon/15 pb-4 mb-8 sm:mb-10 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between sm:gap-4">
              <div>
                <p className="flex items-center gap-2 text-neon text-xs mb-2">
                  <FolderGit2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span className="text-gray-600">{index}</span>
                  <span className="w-6 h-px bg-neon/40" />
                  <span className="animate-blink">_</span>
                </p>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-100 tracking-tight">
                  Projects
                </h2>
              </div>
              <p className="text-xs text-gray-600 tabular-nums">{projects.length} indexed</p>
            </div>
          )}

          {showFilters && (
            <div className="flex flex-wrap gap-2 mb-8 sm:mb-10">
              {tags.map((tag) => {
                const active = activeTag === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setActiveTag(tag)}
                    aria-pressed={active}
                    className={`inline-flex min-h-[44px] sm:min-h-0 items-center px-3.5 py-2 sm:py-1.5 text-[11px] tracking-wide border transition-all duration-300 ${
                      active
                        ? 'bg-neon text-black border-neon font-semibold shadow-neon'
                        : 'bg-base-800 text-gray-500 border-neon/15 hover:text-neon hover:border-neon/50'
                    }`}
                  >
                    {tag === ALL ? 'all' : tag.toLowerCase()}
                  </button>
                );
              })}
            </div>
          )}

          <motion.div layout className="grid md:grid-cols-2 gap-5">
            <AnimatePresence mode="popLayout">
              {filtered.map((project, index) => (
                <ProjectCard key={project.title} project={project} index={index} />
              ))}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <div className="hud-panel p-12 text-center">
              <p className="text-neon text-xs mb-2">&gt;_ no records</p>
              <p className="text-sm text-gray-600">Nothing filed under this tag yet.</p>
            </div>
          )}

          {hiddenCount > 0 && (
            <Reveal delay={0.16}>
              <div className="mt-8 sm:mt-10 flex flex-col items-center gap-3">
                <Link
                  to="/projects"
                  className="group inline-flex min-h-[44px] sm:min-h-0 items-center gap-2 border border-neon/40 px-5 py-2.5 text-center text-xs uppercase tracking-wide text-neon transition-all duration-300 hover:border-neon hover:bg-neon/10 hover:shadow-neon"
                >
                  view all {projects.length} projects
                  <ArrowUpRight
                    className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={1.75}
                  />
                </Link>
                <p className="text-[11px] text-gray-700 tabular-nums">
                  +{hiddenCount} more on the projects page
                </p>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
};

export default Projects;
