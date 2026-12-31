import { GraduationCap } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function AboutSection() {
  const { about } = PORTFOLIO_PROFILE;

  return (
    <section
      id="about"
      className="relative py-14 sm:py-28 border-t border-white/[0.06]"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
        {/* Asymmetrical three-column narrative intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Column 1: Story heading */}
          <Reveal className="lg:col-span-3">
            <p className="text-[13px] font-medium text-[#C49CFF] tracking-[0.04em] mb-3">
              {about.eyebrow}
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-[clamp(1.9rem,3vw,2.6rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-white [text-wrap:balance]">
              {about.heading}
            </h2>
          </Reveal>

          {/* Column 2: Personal story & interests */}
          <Reveal delay={70} className="lg:col-span-5 space-y-5">
            {about.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-[15.5px] leading-[1.72] text-[#B6B6C4]"
              >
                {paragraph}
              </p>
            ))}

            <div className="pt-4 border-t border-white/[0.07]">
              <p className="text-[12.5px] font-medium text-[#8E8E9E] mb-2.5">
                Areas of curiosity
              </p>
              <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[13.5px] font-medium text-[#EAEAF2]">
                {about.interests.map((interest, idx) => (
                  <span key={interest} className="inline-flex items-center gap-2.5">
                    <span>{interest}</span>
                    {idx < about.interests.length - 1 && (
                      <span aria-hidden="true" className="text-[#A86BFF]/80">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </p>
            </div>
          </Reveal>

          {/* Column 3: Transparent glass education card */}
          <Reveal delay={130} className="lg:col-span-4">
            <div className="glass-panel rounded-2xl p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4 mb-5">
                <div className="w-10 h-10 rounded-xl bg-[#8B35FF]/14 border border-[#A86BFF]/28 flex items-center justify-center shrink-0">
                  <GraduationCap className="w-5 h-5 text-[#C8A4FF]" aria-hidden="true" />
                </div>
                <span className="font-[family-name:var(--font-mono)] text-[12px] text-[#A2A2B2] tabular-nums">
                  {about.education.period}
                </span>
              </div>

              <p className="text-[12.5px] font-medium text-[#C49CFF] mb-1.5">
                Education
              </p>
              <h3 className="font-[family-name:var(--font-display)] text-[19px] font-semibold leading-[1.3] text-white">
                {about.education.degree}
              </h3>
              <p className="mt-1.5 text-[14px] font-medium text-[#E4E4EC]">
                {about.education.curriculum}
              </p>
              <p className="mt-4 text-[13.5px] leading-[1.6] text-[#9A9AAA]">
                {about.education.note}
              </p>
            </div>
          </Reveal>
        </div>

        {/* Clean learning & project-building journey timeline */}
        <Reveal delay={150} className="mt-16 pt-12 border-t border-white/[0.06]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <h3 className="font-[family-name:var(--font-display)] text-[21px] sm:text-[23px] font-semibold tracking-[-0.02em] text-white">
              Learning & Building Journey
            </h3>
            <p className="text-[13.5px] text-[#9696A6]">
              From core CS foundations to hands-on digital products.
            </p>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {about.timeline.map((step, idx) => (
              <li
                key={step.id}
                className="glass-tile rounded-2xl p-6 flex flex-col justify-between relative"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="font-[family-name:var(--font-mono)] text-[13px] font-medium text-[#C49CFF] tabular-nums">
                      {step.period}
                    </span>
                    <span className="font-[family-name:var(--font-mono)] text-[11.5px] text-[#7D7D8C] tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <h4 className="font-[family-name:var(--font-display)] text-[17.5px] font-semibold text-white leading-[1.3]">
                    {step.title}
                  </h4>
                  <p className="mt-2.5 text-[14px] leading-[1.62] text-[#A0A0B0]">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>

        {/* Editable personal highlights strip */}
        <Reveal delay={180} className="mt-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
            {about.highlights.map((item) => (
              <div
                key={item.id}
                className="glass-tile rounded-2xl px-6 py-4 flex flex-col gap-1"
              >
                <span className="text-[12px] text-[#9292A2]">{item.label}</span>
                <span className="font-[family-name:var(--font-display)] text-[16.5px] font-semibold text-white tracking-[-0.01em]">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
