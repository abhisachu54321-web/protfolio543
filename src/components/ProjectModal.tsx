import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { ArrowUpRight, ImagePlus, RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { SocialIcon } from './Icons';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSaveCustomSlot: (updated: Partial<ProjectItem>) => void;
  onResetCustomSlot: () => void;
}

export function ProjectModal({
  project,
  onClose,
  onSaveCustomSlot,
  onResetCustomSlot,
}: ProjectModalProps) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [description, setDescription] = useState('');
  const [technologies, setTechnologies] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [liveUrl, setLiveUrl] = useState('');
  const [previewImage, setPreviewImage] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!project) return;
    setEditing(false);
    setTitle(project.title);
    setSubtitle(project.subtitle);
    setDescription(project.description);
    setTechnologies(project.technologies.join(', '));
    setGithubUrl(project.githubUrl);
    setLiveUrl(project.liveUrl);
    setPreviewImage(project.image);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [project, onClose]);

  if (!project) return null;

  const handleImageUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPreviewImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    const cleanedTech = technologies
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    onSaveCustomSlot({
      title: title.trim() || 'Flames',
      subtitle: subtitle.trim() || 'Reserved Project Slot',
      description: description.trim() || project.description,
      longDescription: description.trim() || project.longDescription,
      technologies: cleanedTech,
      githubUrl: githubUrl.trim(),
      liveUrl: liveUrl.trim(),
      image: previewImage || project.image,
      status:
        description.trim() && description.trim() !== project.description
          ? 'Project'
          : 'Editable Slot',
    });
    setEditing(false);
  };

  const hasTech = project.technologies.length > 0;
  const hasLinks = Boolean(project.githubUrl || project.liveUrl);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/68 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[780px] max-h-[90vh] overflow-y-auto rounded-[24px] glass-panel bg-[#07070C]/55 shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top image header */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0A0A12]">
          <img
            src={editing ? previewImage : project.image}
            alt={project.imageAlt}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#08080F]/90 via-[#08080F]/45 to-transparent"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#050507]/55 backdrop-blur-md border border-white/18 flex items-center justify-center text-white hover:bg-white/15 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <span className="absolute top-4 left-4 font-[family-name:var(--font-mono)] text-[12px] text-white/90 bg-[#050507]/55 backdrop-blur-md border border-white/16 px-3 py-1 rounded-full tabular-nums">
            {project.index}
          </span>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8">
          {!editing ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2.5 text-[13px] text-[#A0A0B0]">
                  <span className="text-[#C49CFF] font-medium">{project.status}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{project.year}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.subtitle}</span>
                </div>

                {project.isEditableSlot && (
                  <button
                    type="button"
                    onClick={() => setEditing(true)}
                    className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#EFE6FF] bg-[#8B35FF]/20 hover:bg-[#8B35FF]/32 border border-[#A86BFF]/40 px-3 py-1.5 rounded-full transition-colors cursor-pointer"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    <span>Edit Flames</span>
                  </button>
                )}
              </div>

              <h3
                id="project-modal-title"
                className="mt-3 font-[family-name:var(--font-display)] text-[clamp(1.65rem,3vw,2.2rem)] font-semibold tracking-[-0.025em] text-white"
              >
                {project.title}
              </h3>

              <p className="mt-4 text-[15px] leading-[1.72] text-[#BCBCCA]">
                {project.longDescription}
              </p>

              {/* Highlights */}
              {project.highlights.length > 0 && (
                <div className="mt-6 pt-6 border-t border-white/[0.08]">
                  <p className="text-[12.5px] font-medium text-[#9696A6] mb-3">
                    Notes
                  </p>
                  <ul className="space-y-2.5">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-[14px] text-[#DCDCE8]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1.5 h-1.5 rounded-full bg-[#A86BFF] shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Stack & actions rendered only when present */}
              {(hasTech || hasLinks) && (
                <div className="mt-7 pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                  {hasTech ? (
                    <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] text-[#C4C4D2]">
                      {project.technologies.map((tech, idx) => (
                        <span key={tech} className="inline-flex items-center gap-2.5">
                          <span>{tech}</span>
                          {idx < project.technologies.length - 1 && (
                            <span aria-hidden="true" className="text-white/25">/</span>
                          )}
                        </span>
                      ))}
                    </p>
                  ) : (
                    <span />
                  )}

                  {hasLinks && (
                    <div className="flex flex-wrap items-center gap-3 shrink-0">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex items-center gap-2 h-10 px-4 rounded-full text-[13px] font-medium text-white glass-button whitespace-nowrap"
                        >
                          <SocialIcon id="github" className="w-4 h-4" />
                          <span>GitHub</span>
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex items-center gap-1.5 h-10 px-5 rounded-full text-[13px] font-medium text-white btn-violet whitespace-nowrap"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              )}
            </>
          ) : (
            <form onSubmit={handleSave} className="space-y-4">
              <div className="flex items-center justify-between gap-4 mb-2">
                <h3
                  id="project-modal-title"
                  className="font-[family-name:var(--font-display)] text-[22px] font-semibold text-white"
                >
                  Edit {project.title} Slot
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    onResetCustomSlot();
                    setEditing(false);
                  }}
                  className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#B0B0C0] hover:text-white cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              </div>
              <p className="text-[13px] text-[#9C9CAC]">
                Changes save locally in this browser preview. Mirror final details and assets in{' '}
                <code className="font-[family-name:var(--font-mono)] text-[#D6BDFF]">
                  src/data/portfolioData.ts
                </code>{' '}
                before exporting.
              </p>

              <div className="pt-1">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-2 h-10 px-4 rounded-full text-[13px] font-medium text-white glass-button cursor-pointer"
                >
                  <ImagePlus className="w-4 h-4 text-[#C49CFF]" />
                  <span>Upload Preview Image</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="block text-[12.5px] font-medium text-[#C0C0CE] mb-1.5">
                    Project Title
                  </span>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Flames"
                    className="w-full h-11 px-3.5 rounded-xl bg-white/[0.04] border border-white/[0.12] text-[14px] text-white placeholder:text-[#666675] focus:border-[#A86BFF] focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="block text-[12.5px] font-medium text-[#C0C0CE] mb-1.5">
                    Short Category
                  </span>
                  <input
                    type="text"
                    value={subtitle}
                    onChange={(e) => setSubtitle(e.target.value)}
                    placeholder="e.g. Web Application"
                    className="w-full h-11 px-3.5 rounded-xl bg-white/[0.04] border border-white/[0.12] text-[14px] text-white placeholder:text-[#666675] focus:border-[#A86BFF] focus:outline-none"
                  />
                </label>
              </div>

              <label className="block">
                <span className="block text-[12.5px] font-medium text-[#C0C0CE] mb-1.5">
                  Description
                </span>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe Flames in your own words..."
                  className="w-full p-3.5 rounded-xl bg-white/[0.04] border border-white/[0.12] text-[14px] text-white placeholder:text-[#666675] focus:border-[#A86BFF] focus:outline-none resize-none"
                />
              </label>

              <label className="block">
                <span className="block text-[12.5px] font-medium text-[#C0C0CE] mb-1.5">
                  Technology Tags (comma separated)
                </span>
                <input
                  type="text"
                  value={technologies}
                  onChange={(e) => setTechnologies(e.target.value)}
                  placeholder="React, TypeScript, Tailwind CSS"
                  className="w-full h-11 px-3.5 rounded-xl bg-white/[0.04] border border-white/[0.12] text-[14px] text-white placeholder:text-[#666675] focus:border-[#A86BFF] focus:outline-none"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="block text-[12.5px] font-medium text-[#C0C0CE] mb-1.5">
                    GitHub URL (optional)
                  </span>
                  <input
                    type="url"
                    value={githubUrl}
                    onChange={(e) => setGithubUrl(e.target.value)}
                    placeholder="https://github.com/..."
                    className="w-full h-11 px-3.5 rounded-xl bg-white/[0.04] border border-white/[0.12] text-[14px] text-white placeholder:text-[#666675] focus:border-[#A86BFF] focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="block text-[12.5px] font-medium text-[#C0C0CE] mb-1.5">
                    Live Demo URL (optional)
                  </span>
                  <input
                    type="url"
                    value={liveUrl}
                    onChange={(e) => setLiveUrl(e.target.value)}
                    placeholder="https://..."
                    className="w-full h-11 px-3.5 rounded-xl bg-white/[0.04] border border-white/[0.12] text-[14px] text-white placeholder:text-[#666675] focus:border-[#A86BFF] focus:outline-none"
                  />
                </label>
              </div>

              <div className="pt-3 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditing(false)}
                  className="h-10 px-5 rounded-full text-[13.5px] font-medium text-[#D4D4E0] hover:text-white glass-button cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-10 px-6 rounded-full text-[13.5px] font-medium text-white btn-violet cursor-pointer"
                >
                  Save Preview
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
