import { useState, type MouseEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';
import { SocialIcon } from './Icons';
import { MagneticWrap } from './MagneticWrap';

interface HeroProps {
  profilePhoto: string;
  onExploreWork: () => void;
  onConnect: () => void;
}

export function Hero({
  profilePhoto,
  onExploreWork,
  onConnect,
}: HeroProps) {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [sculptureFailed, setSculptureFailed] = useState(false);
  const [photoFailed, setPhotoFailed] = useState(false);

  const hasCustomPhoto = Boolean(profilePhoto) && !photoFailed;

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * 12, y: ny * 9 });
  };

  const handleMouseLeave = () => setParallax({ x: 0, y: 0 });

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-0 sm:min-h-[min(100svh,760px)] md:min-h-[min(100svh,900px)] flex items-center pt-[94px] pb-12 sm:pt-28 sm:pb-16 md:pt-32 md:pb-20 overflow-x-clip overflow-y-hidden"
    >
      {/* Subtle architectural grid overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 architectural-grid opacity-85"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[8%] w-[280px] h-[280px] sm:w-[460px] sm:h-[460px] rounded-full bg-[#8B35FF]/[0.085] blur-[95px] sm:blur-[115px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-4 min-[360px]:px-5 sm:px-6 md:px-8 lg:px-10">
        <div className="grid grid-cols-[minmax(0,1fr)] sm:grid-cols-12 items-center gap-7 sm:gap-6 md:gap-8 lg:gap-10">
          {/* Left typography column (first & left-aligned on mobile like reference, left on desktop) */}
          <div className="min-w-0 sm:col-span-7 md:col-span-6 flex flex-col items-start text-left">
            <p className="text-[12px] sm:text-[13px] font-medium text-[#BFA0F2] tracking-[0.2em] mb-2.5 sm:mb-4">
              {PORTFOLIO_PROFILE.greeting}
            </p>

            <h1 className="font-[family-name:var(--font-display)] text-[clamp(2.1rem,9.2vw,2.75rem)] sm:text-[clamp(2.45rem,5.4vw,3.8rem)] md:text-[clamp(2.7rem,5.2vw,4.9rem)] lg:text-[clamp(2.85rem,6.2vw,4.9rem)] font-semibold leading-[1.04] sm:leading-[1.02] tracking-[-0.03em] sm:tracking-[-0.032em] text-white [text-wrap:balance]">
              {PORTFOLIO_PROFILE.name}
            </h1>

            <p className="mt-2.5 sm:mt-4 text-[15px] min-[390px]:text-[16px] sm:text-[17px] md:text-[18.5px] font-medium text-[#E8E8F0] tracking-[-0.01em] whitespace-normal [text-wrap:balance]">
              {PORTFOLIO_PROFILE.subtitle}
            </p>

            <p className="mt-3.5 sm:mt-5 max-w-[33ch] sm:max-w-[44ch] lg:max-w-[46ch] text-[14.5px] sm:text-[15px] md:text-[16px] leading-[1.6] sm:leading-[1.68] text-[#A6A6B6] [text-wrap:pretty]">
              {PORTFOLIO_PROFILE.heroDescription}
            </p>

            {/* Two primary CTA buttons — stacked left-aligned on mobile like reference, inline on larger screens */}
            <div className="mt-6 sm:mt-8 md:mt-9 flex flex-col items-start sm:flex-row sm:flex-wrap sm:items-center gap-2.5 sm:gap-3 md:gap-4 w-full sm:w-auto">
              <MagneticWrap>
                <button
                  type="button"
                  onClick={onExploreWork}
                  className="inline-flex items-center justify-center gap-2 h-[46px] sm:h-12 px-6 rounded-full text-[14.5px] font-medium text-white btn-violet whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Explore My Work</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </MagneticWrap>

              <button
                type="button"
                onClick={onConnect}
                className="inline-flex items-center justify-center gap-2 h-[46px] sm:h-12 px-6 rounded-full text-[14.5px] font-medium text-[#EFEFF5] glass-button whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Let’s Connect</span>
                <ArrowUpRight className="w-4 h-4 text-[#C49CFF]" aria-hidden="true" />
              </button>
            </div>

            {/* Social links — left-aligned below divider */}
            <div className="mt-6 pt-4 sm:mt-8 sm:pt-5 md:mt-10 md:pt-6 border-t border-white/[0.08] w-full max-w-[460px] flex flex-wrap items-center justify-start gap-x-5 min-[390px]:gap-x-6 gap-y-1.5 sm:gap-y-2">
              {PORTFOLIO_PROFILE.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#A4A4B4] hover:text-white transition-colors min-h-[40px] whitespace-nowrap shrink-0 group"
                >
                  <SocialIcon
                    id={social.id}
                    className="w-4 h-4 text-[#B8B8C6] group-hover:text-[#C49CFF] transition-colors"
                  />
                  <span>{social.label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Right liquid-glass portrait frame with subtle rim light (below writings on mobile, right on desktop) */}
          <div className="sm:col-span-5 md:col-span-6 relative flex items-center justify-center sm:justify-end mt-2 sm:mt-0">
            <div
              style={{
                transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
                transition: 'transform 280ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className="relative w-full max-w-[232px] min-[360px]:max-w-[248px] min-[390px]:max-w-[264px] min-[430px]:max-w-[280px] sm:max-w-[260px] md:max-w-[340px] lg:max-w-[400px]"
            >
              {/* Restrained atmospheric halo behind glass vessel */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 sm:-inset-8 rounded-[36px] sm:rounded-[48px] bg-[radial-gradient(circle_at_60%_38%,rgba(139,53,255,0.16)_0%,rgba(255,255,255,0.025)_48%,transparent_72%)] blur-xl sm:blur-2xl"
              />

              {/* Layered transparent back glass plate for realistic depth */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 translate-x-2 translate-y-2 sm:translate-x-3.5 sm:translate-y-3.5 rounded-[24px] sm:rounded-[30px] border border-white/[0.08] bg-white/[0.012] backdrop-blur-[6px]"
              />

              {/* Main optical liquid-glass portrait container */}
              <div className="relative portrait-glass-frame rounded-[24px] sm:rounded-[30px] p-2 sm:p-3 group">
                <div className="relative w-full aspect-[4/5] overflow-hidden rounded-[18px] sm:rounded-[22px] bg-[#08080D]/85">
                  {hasCustomPhoto ? (
                    <>
                      <img
                        src={profilePhoto}
                        alt={`${PORTFOLIO_PROFILE.name} portrait`}
                        referrerPolicy="no-referrer"
                        onError={() => setPhotoFailed(true)}
                        className="w-full h-full object-cover object-top select-none"
                      />
                      {/* Edge-only subtle rim highlight so face stays completely clear */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-[18px] sm:rounded-[22px] shadow-[inset_0_0_22px_rgba(139,53,255,0.16),inset_0_1px_0_rgba(255,255,255,0.2)]"
                      />
                    </>
                  ) : (
                    <>
                      {!sculptureFailed ? (
                        <img
                          src={PORTFOLIO_PROFILE.heroSculptureImage}
                          alt="ABHI543 translucent 3D glass sculpture"
                          referrerPolicy="no-referrer"
                          onError={() => setSculptureFailed(true)}
                          className="w-full h-full object-cover scale-105 animate-float-sculpture mix-blend-lighten select-none"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-[#8B35FF]/20 via-[#0E0B18] to-[#050507]" />
                      )}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050507]/75 via-transparent to-transparent"
                      />
                    </>
                  )}

                  {/* Subtle specular diagonal glass sheen strictly at top corner */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(132deg,rgba(255,255,255,0.11)_0%,rgba(255,255,255,0.0)_28%)]"
                  />
                </div>
              </div>

              {/* Floating glass label positioned cleanly below frame edge */}
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 sm:left-4 sm:translate-x-0 md:left-6 md:-bottom-4 glass-panel px-3 py-1.5 sm:px-4 sm:py-2 rounded-full">
                <p className="text-[11px] sm:text-[12.5px] font-medium tracking-[0.06em] text-[#EFEBF8] whitespace-nowrap">
                  {PORTFOLIO_PROFILE.heroFloatingLabel}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
