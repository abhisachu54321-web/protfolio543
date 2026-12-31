import { useState } from 'react';
import { ArrowUpRight, SlidersHorizontal } from 'lucide-react';
import { type ProjectItem } from '../data/portfolioData';
import { SocialIcon } from './Icons';
import { Reveal } from './Reveal';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}

function ProjectCard({
  project,
  onSelect,
}: {
  project: ProjectItem;
  onSelect: () => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const hasTech = project.technologies.length > 0;
  const hasLinks = Boolean(project.githubUrl || project.liveUrl);

  return (
    <article className="group flex flex-col h-full rounded-2xl overflow-hidden glass-card">
      {/* Image container with subtle zoom */}
      <button
        type="button"
        onClick={onSelect}
        className="relative w-full overflow-hidden bg-[#08080D]/60 aspect-[16/10] lg:aspect-auto lg:h-[320px] text-left cursor-pointer focus-visible:outline-offset-[-3px]"
        aria-label={`View details for ${project.title}`}
      >
        {!imgFailed ? (
          <img
            src={project.image}
            alt={project.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#1B1230]/80 via-[#0E0C14]/80 to-[#050507] px-6 text-center">
            <span className="font-[family-name:var(--font-display)] text-2xl font-semibold text-white/90">
              {project.title}
            </span>
            <span className="mt-1 text-sm text-[#9A9AA6]">{project.subtitle}</span>
          </div>
        )}

        {/* Measured bottom scrim for crisp image-to-glass transition */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#07070C]/80 via-[#07070C]/28 to-transparent"
        />

        {/* Quiet index top-left */}
        <span className="absolute top-4 left-4 font-[family-name:var(--font-mono)] text-[12px] font-medium text-white/90 bg-[#050507]/45 backdrop-blur-md border border-white/16 px-2.5 py-1 rounded-full tabular-nums">
          {project.index}
        </span>

        {/* Customizable indicator only for reserved editable slot */}
        {project.isEditableSlot && (
          <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 text-[12px] font-medium text-[#EFE6FF] bg-[#08080F]/50 backdrop-blur-md border border-[#A86BFF]/40 px-3 py-1 rounded-full">
            <SlidersHorizontal className="w-3 h-3 text-[#C49CFF]" aria-hidden="true" />
            <span>Editable</span>
          </span>
        )}
      </button>

      {/* Transparent glass content area */}
      <div className="flex flex-col flex-1 p-6 sm:p-7">
        {/* Clean unboxed metadata row */}
        <div className="flex items-center justify-between gap-4 text-[12.5px] text-[#9696A6]">
          <div className="flex items-center gap-2 min-w-0 truncate">
            <span className="text-[#C49CFF] font-medium">{project.status}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{project.year}</span>
          </div>
          <button
            type="button"
            onClick={onSelect}
            className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[#D2D2DF] group-hover:text-white transition-colors shrink-0 cursor-pointer"
          >
            <span>{project.isEditableSlot ? 'Edit slot' : 'Details'}</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-[#C49CFF]" />
          </button>
        </div>

        <button
          type="button"
          onClick={onSelect}
          className="mt-3 text-left cursor-pointer group/title"
        >
          <h3 className="font-[family-name:var(--font-display)] text-[22px] sm:text-[24px] font-semibold tracking-[-0.02em] text-white group-hover/title:text-[#E8DCFF] transition-colors">
            {project.title}
          </h3>
        </button>

        <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#A4A4B4] flex-1 max-w-[60ch]">
          {project.description}
        </p>

        {/* Bottom row shown only when stack tags or valid links exist */}
        {(hasTech || hasLinks) && (
          <div className="mt-6 pt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
            {hasTech ? (
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12.5px] text-[#BCBCCA]">
                {project.technologies.map((tech, idx) => (
                  <span key={`${project.id}-${tech}`} className="inline-flex items-center gap-2">
                    <span>{tech}</span>
                    {idx < project.technologies.length - 1 && (
                      <span aria-hidden="true" className="text-white/25">
                        /
                      </span>
                    )}
                  </span>
                ))}
              </p>
            ) : (
              <span />
            )}

            {hasLinks && (
              <div className="flex items-center gap-4 shrink-0">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`${project.title} GitHub repository`}
                    className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#B4B4C2] hover:text-white transition-colors"
                  >
                    <SocialIcon id="github" className="w-3.5 h-3.5" />
                    <span>Source Code</span>
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`${project.title} live demo`}
                    className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[#C49CFF] hover:text-white transition-colors"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export function ProjectsSection({ projects, onSelectProject }: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      className="relative py-20 sm:py-28 border-t border-white/[0.06]"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-[540px]">
            <p className="text-[13px] font-medium text-[#C49CFF] tracking-[0.04em] mb-3">
              Featured Projects
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-[clamp(1.9rem,3.4vw,2.85rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-white [text-wrap:balance]">
              Selected Builds & Experiments
            </h2>
          </div>
          <p className="text-[15px] leading-[1.6] text-[#9C9CAC] max-w-[42ch]">
            Six curated builds spanning web apps, tools, AI exploration, and games.
          </p>
        </Reveal>

        {/* Asymmetrical 3-row editorial grid (7/5, 5/7, 7/5) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          {projects.map((project, idx) => {
            const spanClass =
              idx === 0 || idx === 3 || idx === 4 ? 'lg:col-span-7' : 'lg:col-span-5';
            return (
              <Reveal key={project.id} delay={(idx % 2) * 70} className={spanClass}>
                <ProjectCard
                  project={project}
                  onSelect={() => onSelectProject(project)}
                />
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
