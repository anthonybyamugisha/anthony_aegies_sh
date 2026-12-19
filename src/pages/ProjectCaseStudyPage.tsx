import { motion } from 'framer-motion';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  ExternalLink,
  Github,
  Lock,
  Mail,
  Wrench,
} from 'lucide-react';
import { findProjectBySlug } from '../config/projects.data';
import { site } from '../config/site.data';
import SectionHeading from '../components/ui/SectionHeading';

const ProjectCaseStudyPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = findProjectBySlug(slug);

  if (!project) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="pt-16"
      >
        <section className="py-16 sm:py-24">
          <div className="px-6 sm:px-9">
            <div className="mx-auto max-w-3xl hud-panel p-8 sm:p-12 text-center">
              <p className="text-neon text-xs mb-2">&gt;_ project not found</p>
              <p className="text-sm text-gray-500 mb-6">
                This case study does not exist or has moved.
              </p>
              <Link
                to="/projects"
                className="inline-flex min-h-[44px] sm:min-h-0 items-center gap-2 border border-neon/40 px-5 py-2.5 text-xs uppercase tracking-wide text-neon transition-all duration-300 hover:border-neon hover:bg-neon/10 hover:shadow-neon"
              >
                <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
                back to projects
              </Link>
            </div>
          </div>
        </section>
      </motion.div>
    );
  }

  const Icon = project.icon;
  const { caseStudy } = project;
  const detailsHref = `mailto:${site.email}?subject=${encodeURIComponent(
    `Details on request: ${project.title}`
  )}`;
  const showDetails = project.confidential || project.detailsOnRequest;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-16"
    >
      <section className="py-16 sm:py-24">
        <div className="px-6 sm:px-9">
          <div className="mx-auto max-w-3xl">
            <Link
              to="/projects"
              className="group inline-flex min-h-[44px] sm:min-h-0 items-center gap-2 text-xs uppercase tracking-[0.15em] text-gray-600 transition-colors hover:text-neon"
            >
              <ArrowLeft
                className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5"
                strokeWidth={1.5}
              />
              all projects
            </Link>

            <div className="mt-6">
              <SectionHeading
                index="02.case"
                title={project.title}
                icon={Icon}
                subtitle={project.description}
                action={
                  project.confidential ? (
                    <span className="inline-flex items-center gap-1.5 border border-amber-400/40 px-2 py-1 text-[9px] tracking-[0.15em] text-amber-400/80">
                      <Lock className="w-3 h-3" strokeWidth={1.5} />
                      CONFIDENTIAL
                    </span>
                  ) : undefined
                }
              />
            </div>

            <div className="flex flex-wrap gap-1.5 mb-8">
              {project.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>

            <div className="space-y-5 sm:space-y-6">
              <div className="hud-panel p-5 sm:p-6">
                <p className="hud-label mb-3">// context</p>
                <p className="text-sm text-gray-400 leading-relaxed">{caseStudy.context}</p>
              </div>

              <div className="hud-panel p-5 sm:p-6">
                <p className="hud-label mb-3">// the problem</p>
                <p className="text-sm text-gray-400 leading-relaxed">{caseStudy.problem}</p>
              </div>

              <div className="hud-panel p-5 sm:p-6">
                <p className="hud-label mb-3">// approach</p>
                <ul className="space-y-2.5">
                  {caseStudy.approach.map((step) => (
                    <li key={step} className="flex items-start gap-2.5 text-sm text-gray-400 leading-relaxed">
                      <span className="mt-0.5 text-neon">&gt;</span>
                      {step}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="hud-panel p-5 sm:p-6">
                <p className="hud-label mb-3">// tools</p>
                <div className="flex flex-wrap gap-1.5">
                  {caseStudy.tools.map((tool) => (
                    <span key={tool} className="tag inline-flex items-center gap-1.5">
                      <Wrench className="w-3 h-3 text-neon/70" strokeWidth={1.5} />
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="hud-panel p-5 sm:p-6">
                <p className="hud-label mb-3">// outcome</p>
                <p className="text-sm text-gray-400 leading-relaxed">{caseStudy.outcome}</p>
              </div>

              {caseStudy.privacyNote && (
                <div className="hud-panel p-5 sm:p-6 border-amber-400/20">
                  <p className="hud-label mb-3 flex items-center gap-1.5">
                    <Lock className="w-3 h-3" strokeWidth={1.5} />
                    // confidentiality
                  </p>
                  <p className="text-sm text-gray-500 leading-relaxed">{caseStudy.privacyNote}</p>
                </div>
              )}
            </div>

            <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-3 border-t border-neon/10 pt-6">
              {showDetails && (
                <a
                  href={detailsHref}
                  className="inline-flex min-h-[44px] sm:min-h-0 items-center gap-2 border border-neon/40 px-5 py-2.5 text-xs uppercase tracking-wide text-neon transition-all duration-300 hover:border-neon hover:bg-neon/10 hover:shadow-neon"
                >
                  <Mail className="w-3.5 h-3.5" strokeWidth={1.5} />
                  {project.confidential ? 'Details on request' : 'Ask about this project'}
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] sm:min-h-0 items-center gap-2 border border-neon/40 px-5 py-2.5 text-xs uppercase tracking-wide text-neon transition-all duration-300 hover:border-neon hover:bg-neon/10 hover:shadow-neon"
                >
                  <Github className="w-3.5 h-3.5" strokeWidth={1.5} />
                  GitHub
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] sm:min-h-0 items-center gap-2 border border-neon/40 px-5 py-2.5 text-xs uppercase tracking-wide text-neon transition-all duration-300 hover:border-neon hover:bg-neon/10 hover:shadow-neon"
                >
                  <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
                  Live demo
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default ProjectCaseStudyPage;
