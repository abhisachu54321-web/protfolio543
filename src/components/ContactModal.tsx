import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

export function ContactModal({ open, onClose }: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [prepared, setPrepared] = useState(false);

  useEffect(() => {
    if (!open) return;
    setPrepared(false);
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

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio inquiry from ${name.trim() || 'a visitor'}`,
    );
    const body = encodeURIComponent(
      `${message.trim()}\n\n—\n${name.trim()}${email.trim() ? ` (${email.trim()})` : ''}`,
    );
    setPrepared(true);
    window.location.href = `mailto:${PORTFOLIO_PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/68 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[520px] rounded-[24px] glass-panel bg-[#07070C]/55 p-6 sm:p-8 shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close message dialog"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.1] flex items-center justify-center text-[#D8D8E4] hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <p className="text-[12.5px] font-medium text-[#B892FF] mb-2">
          Get in Touch
        </p>
        <h3
          id="contact-modal-title"
          className="font-[family-name:var(--font-display)] text-[26px] font-semibold tracking-[-0.02em] text-white"
        >
          Send a Message
        </h3>
        <p className="mt-2 text-[14px] leading-[1.6] text-[#9A9AA8]">
          Compose your note below—it opens directly in your email client addressed to{' '}
          <span className="text-[#E0E0EA]">{PORTFOLIO_PROFILE.email}</span>.
        </p>

        {!prepared ? (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block">
                <span className="block text-[12.5px] font-medium text-[#B4B4C2] mb-1.5">
                  Your Name
                </span>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex"
                  className="w-full h-11 px-3.5 rounded-xl bg-white/[0.04] border border-white/[0.11] text-[14px] text-white placeholder:text-[#666675] focus:border-[#8B35FF] focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="block text-[12.5px] font-medium text-[#B4B4C2] mb-1.5">
                  Email Address
                </span>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full h-11 px-3.5 rounded-xl bg-white/[0.04] border border-white/[0.11] text-[14px] text-white placeholder:text-[#666675] focus:border-[#8B35FF] focus:outline-none"
                />
              </label>
            </div>

            <label className="block">
              <span className="block text-[12.5px] font-medium text-[#B4B4C2] mb-1.5">
                Message
              </span>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your idea, project, or collaboration..."
                className="w-full p-3.5 rounded-xl bg-white/[0.04] border border-white/[0.11] text-[14px] text-white placeholder:text-[#666675] focus:border-[#8B35FF] focus:outline-none resize-none"
              />
            </label>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="h-11 px-5 rounded-full text-[13.5px] font-medium text-[#C8C8D4] hover:text-white bg-white/[0.05] hover:bg-white/[0.09] transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 h-11 px-6 rounded-full text-[13.5px] font-medium text-white btn-violet cursor-pointer"
              >
                <span>Open in Email</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        ) : (
          <div className="mt-6 rounded-2xl bg-[#8B35FF]/[0.09] border border-[#8B35FF]/30 p-5">
            <div className="flex items-center gap-2.5 text-white font-medium text-[15px]">
              <Check className="w-4 h-4 text-[#C49CFF]" />
              <span>Email draft prepared</span>
            </div>
            <p className="mt-2 text-[13.5px] leading-[1.6] text-[#B8B8C8]">
              Your default email client should open with your message ready. If it did not open, copy the address directly from the Contact section.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-4 h-10 px-5 rounded-full text-[13px] font-medium text-white btn-violet cursor-pointer"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
