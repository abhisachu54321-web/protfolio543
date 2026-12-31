import { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import {
  PORTFOLIO_PROFILE,
  SKILL_CATEGORIES,
  type ProjectItem,
} from '../data/portfolioData';

interface CVModalProps {
  open: boolean;
  projects: ProjectItem[];
  onClose: () => void;
}

export function CVModal({ open, projects, onClose }: CVModalProps) {
  useEffect(() => {
    if (!open) return;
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
  }, [open, onClose]);

  if (!open) return null;

  const handleDownloadText = () => {
    const lines = [
      `${PORTFOLIO_PROFILE.name} (${PORTFOLIO_PROFILE.brand})`,
      PORTFOLIO_PROFILE.subtitle,
      `Email: ${PORTFOLIO_PROFILE.email}`,
      `Location: ${PORTFOLIO_PROFILE.location}`,
      '',
      'SUMMARY',
      ...PORTFOLIO_PROFILE.about.paragraphs,
      '',
      'EDUCATION',
      `${PORTFOLIO_PROFILE.about.education.degree} — ${PORTFOLIO_PROFILE.about.education.curriculum} (${PORTFOLIO_PROFILE.about.education.period})`,
      PORTFOLIO_PROFILE.about.education.note,
      '',
      'SKILLS',
      ...SKILL_CATEGORIES.map(
        (cat) => `${cat.title}: ${cat.items.map((i) => i.name).join(', ')}`,
      ),
      '',
      'PROJECTS',
      ...projects
        .filter((p) => !p.isEditableSlot || p.title !== 'Next Experiment')
        .map(
          (p) =>
            `${p.title} (${p.year}) — ${p.subtitle}\n  ${p.description}\n  Stack: ${p.technologies.join(', ')}`,
        ),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Abhishek_S_ABHI543_CV.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/68 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[680px] max-h-[88vh] overflow-y-auto rounded-[24px] glass-panel bg-[#07070C]/55 p-6 sm:p-8 shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close CV preview"
          className="absolute top-5 right-5 w-9 h-9 rounded-full glass-button flex items-center justify-center text-[#D8D8E4] hover:text-white cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <p className="text-[12.5px] font-medium text-[#C49CFF] mb-2">
          Curriculum Vitae
        </p>
        <h3
          id="cv-modal-title"
          className="font-[family-name:var(--font-display)] text-[26px] font-semibold tracking-[-0.02em] text-white"
        >
          {PORTFOLIO_PROFILE.name}
        </h3>
        <p className="mt-1 text-[14px] text-[#A4A4B4]">
          {PORTFOLIO_PROFILE.subtitle} · {PORTFOLIO_PROFILE.location}
        </p>

        <div className="mt-6 pt-6 border-t border-white/[0.08] space-y-6 text-[14px]">
          <div>
            <h4 className="text-[12.5px] font-medium text-[#C49CFF] mb-2">
              Education
            </h4>
            <p className="font-medium text-white">
              {PORTFOLIO_PROFILE.about.education.degree}
            </p>
            <p className="text-[#9A9AA8] mt-0.5">
              {PORTFOLIO_PROFILE.about.education.curriculum} ·{' '}
              {PORTFOLIO_PROFILE.about.education.period}
            </p>
          </div>

          <div>
            <h4 className="text-[12.5px] font-medium text-[#C49CFF] mb-2">
              Skills
            </h4>
            <div className="space-y-1.5 text-[#C8C8D4]">
              {SKILL_CATEGORIES.map((cat) => (
                <p key={cat.id}>
                  <span className="text-white font-medium">{cat.title}:</span>{' '}
                  {cat.items.map((item) => item.name).join(', ')}
                </p>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-[12.5px] font-medium text-[#C49CFF] mb-2">
              Selected Projects
            </h4>
            <div className="space-y-3">
              {projects
                .filter((p) => !p.isEditableSlot || p.status !== 'Editable Slot')
                .map((p) => (
                  <div key={p.id}>
                    <p className="font-medium text-white">
                      {p.title}{' '}
                      <span className="text-[#8E8E9C] font-normal">
                        · {p.subtitle} ({p.year})
                      </span>
                    </p>
                    <p className="text-[#9A9AA8] mt-0.5 leading-[1.55]">
                      {p.description}
                    </p>
                  </div>
                ))}
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
          <p className="text-[12.5px] text-[#8A8A98]">
            Add a PDF URL in <code className="text-[#D1B5FF]">portfolioData.ts</code> anytime.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 h-10 px-4 rounded-full text-[13px] font-medium text-[#E0E0EA] bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.11] transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / PDF</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadText}
              className="inline-flex items-center gap-2 h-10 px-5 rounded-full text-[13px] font-medium text-white btn-violet cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download CV</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
