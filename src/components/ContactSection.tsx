import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';
import { SocialIcon } from './Icons';
import { MagneticWrap } from './MagneticWrap';
import { Reveal } from './Reveal';

interface ContactSectionProps {
  onOpenContactModal: () => void;
}

export function ContactSection({ onOpenContactModal }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback if clipboard permissions are restricted
      const input = document.createElement('input');
      input.value = PORTFOLIO_PROFILE.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28 border-t border-white/[0.06]"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="relative overflow-hidden rounded-[28px] glass-panel p-8 sm:p-12 lg:p-16">
            {/* Restrained corner sheen & subtle violet accent inside panel */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-28 right-[-6%] w-[380px] h-[380px] rounded-full bg-[#8B35FF]/[0.08] blur-[110px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[-30%] left-[-8%] w-[340px] h-[280px] rounded-full bg-white/[0.025] blur-[100px]"
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
              {/* Left message block */}
              <div className="lg:col-span-7">
                <p className="text-[13px] font-medium text-[#C49CFF] tracking-[0.04em] mb-4">
                  Let’s Connect
                </p>
                <h2 className="font-[family-name:var(--font-display)] text-[clamp(2.05rem,4vw,3.25rem)] font-semibold leading-[1.09] tracking-[-0.03em] text-white [text-wrap:balance]">
                  Have an idea? Let’s build something meaningful.
                </h2>
                <p className="mt-5 max-w-[46ch] text-[15.5px] sm:text-[16px] leading-[1.68] text-[#A8A8B8]">
                  Open to interesting projects, collaborations, and opportunities to build something meaningful.
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <MagneticWrap>
                    <button
                      type="button"
                      onClick={onOpenContactModal}
                      className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full text-[14.5px] font-medium text-white btn-violet whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Send Me a Message</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </MagneticWrap>
                </div>
              </div>

              {/* Right editable email & socials */}
              <div className="lg:col-span-5 flex flex-col gap-6 lg:pl-8 lg:border-l border-white/[0.08]">
                <div>
                  <p className="text-[12.5px] font-medium text-[#8C8C9A] mb-2.5">
                    Direct email
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white/[0.03] border border-white/[0.09] px-4 py-3">
                    <a
                      href={`mailto:${PORTFOLIO_PROFILE.email}`}
                      className="inline-flex items-center gap-2.5 text-[14px] font-medium text-[#F0F0F5] hover:text-[#D1B5FF] transition-colors min-w-0 truncate"
                    >
                      <Mail className="w-4 h-4 text-[#B892FF] shrink-0" aria-hidden="true" />
                      <span className="truncate">{PORTFOLIO_PROFILE.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label={copied ? 'Email copied' : 'Copy email address'}
                      className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#B8B8C6] hover:text-white px-2.5 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.09] transition-colors shrink-0 cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#C49CFF]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <p className="text-[12.5px] font-medium text-[#8C8C9A] mb-3">
                    Connect elsewhere
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    {PORTFOLIO_PROFILE.socials.map((social) => (
                      <a
                        key={social.id}
                        href={social.url}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-2 h-10 px-4 rounded-full glass-button text-[13px] font-medium text-[#E0E0EA] hover:text-white whitespace-nowrap shrink-0"
                      >
                        <SocialIcon id={social.id} className="w-3.5 h-3.5 text-[#B892FF]" />
                        <span>{social.label}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
