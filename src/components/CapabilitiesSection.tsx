import { AppWindow, Code2, Layers, Sparkles, Wrench } from 'lucide-react';
import { PORTFOLIO_PROFILE, type CapabilityItem } from '../data/portfolioData';
import { Reveal } from './Reveal';

function CapabilityIcon({ id }: { id: CapabilityItem['id'] }) {
  const cls = 'w-5 h-5 text-[#C8A4FF]';
  switch (id) {
    case 'web':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'uiux':
      return <Layers className={cls} aria-hidden="true" />;
    case 'apps':
      return <AppWindow className={cls} aria-hidden="true" />;
    case 'ai':
      return <Sparkles className={cls} aria-hidden="true" />;
    case 'software':
      return <Wrench className={cls} aria-hidden="true" />;
  }
}

export function CapabilitiesSection() {
  const { capabilities } = PORTFOLIO_PROFILE;

  return (
    <section
      id="capabilities"
      className="relative py-20 sm:py-28 border-t border-white/[0.06]"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-[540px]">
            <p className="text-[13px] font-medium text-[#C49CFF] tracking-[0.04em] mb-3">
              Capabilities
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-[clamp(1.9rem,3.4vw,2.85rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-white [text-wrap:balance]">
              Areas I Explore & Build
            </h2>
          </div>
          <p className="text-[15px] leading-[1.6] text-[#9E9EAE] max-w-[42ch]">
            A focused overview of the disciplines I actively practice through coursework, personal tools, and independent experiments.
          </p>
        </Reveal>

        {/* Balanced 6-column bento grid: 3 tiles on row 1 (2 cols each), 2 wide tiles on row 2 (3 cols each) */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4 sm:gap-5 items-stretch">
          {capabilities.map((item, idx) => {
            const spanClass = idx < 3 ? 'md:col-span-2' : 'md:col-span-3';
            return (
              <Reveal key={item.id} delay={idx * 55} className={spanClass}>
                <div className="glass-card rounded-2xl p-6 sm:p-7 h-full flex flex-col justify-between group">
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#8B35FF]/12 border border-[#A86BFF]/24 flex items-center justify-center mb-5 transition-transform duration-200 group-hover:scale-105">
                      <CapabilityIcon id={item.id} />
                    </div>
                    <h3 className="font-[family-name:var(--font-display)] text-[19px] font-semibold tracking-[-0.015em] text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-[1.64] text-[#A4A4B4]">
                      {item.description}
                    </p>
                  </div>

                  <p className="mt-6 pt-4 border-t border-white/[0.07] text-[12.5px] font-medium text-[#C0C0CE]">
                    {item.focus}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
