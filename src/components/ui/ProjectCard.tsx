import { motion } from 'framer-motion';
import { ArrowRight, Github, ExternalLink, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { LucideIcon } from 'lucide-react';
import type { Project } from '../../config/projects.data';
import { site } from '../../config/site.data';

interface ProjectCardProps {
  project: Project;
  index: number;
}

interface SecondaryLink {
  href: string;
  label: string;
  ariaLabel: string;
  Icon: LucideIcon;
  external: boolean;
}

const ProjectCard = ({ project, index }: ProjectCardProps) => {
  const detailsHref = `mailto:${site.email}?subject=${encodeURIComponent(
    `Details on request: ${project.title}`
  )}`;

  const secondaryLinks: SecondaryLink[] = [
    ...(project.github
      ? [
          {
            href: project.github,
            label: 'GitHub',
            ariaLabel: `${project.title} source code on GitHub`,
            Icon: Github,
            external: true,
          },
        ]
      : []),
    ...(project.demo
      ? [
          {
            href: project.demo,
            label: 'Live demo',
            ariaLabel: `${project.title} live demo`,
            Icon: ExternalLink,
            external: true,
          },
        ]
      : []),
    ...(project.confidential || project.detailsOnRequest
      ? [
          {
            href: detailsHref,
            label: 'Details on request',
            ariaLabel: `Email me for details about ${project.title}`,
            Icon: Mail,
            external: false,
          },
        ]
      : []),
  ];

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      className="hud-panel hud-panel-hover p-5 sm:p-6 flex flex-col"
    >
      <div className="flex items-start justify-between mb-5">
        <project.icon className="w-8 h-8 text-neon" strokeWidth={1.25} />
        <span className="text-[10px] text-gray-700 tabular-nums">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <h3 className="text-base font-semibold text-gray-100 mb-2">{project.title}</h3>
      <p className="text-sm text-gray-500 leading-relaxed mb-5 flex-1">{project.description}</p>

      <div className="flex flex-wrap gap-1.5 mb-5">
        {project.tags.map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </div>

      <div className="pt-4 border-t border-neon/10 flex flex-wrap items-center gap-x-4 gap-y-3">
        <Link
          to={`/projects/${project.slug}`}
          className="group inline-flex min-h-[44px] sm:min-h-0 items-center gap-2 bg-neon px-4 py-2.5 sm:py-2 text-[11px] font-semibold uppercase tracking-wide text-black border border-neon transition-all duration-300 hover:bg-neon-bright hover:shadow-neon"
        >
          Read case study
          <ArrowRight
            className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
            strokeWidth={1.75}
          />
        </Link>

        {secondaryLinks.map(({ href, label, ariaLabel, Icon, external }) => (
          <a
            key={label}
            href={href}
            aria-label={ariaLabel}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="inline-flex min-h-[44px] sm:min-h-0 items-center gap-1.5 text-[11px] text-gray-500 hover:text-neon transition-colors"
          >
            <Icon className="w-3.5 h-3.5" strokeWidth={1.5} />
            {label}
          </a>
        ))}
      </div>
    </motion.article>
  );
};

export default ProjectCard;
