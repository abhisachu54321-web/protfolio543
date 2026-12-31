import { SKILL_CATEGORIES } from '../data/portfolioData';
import { TechIcon } from './Icons';
import { Reveal } from './Reveal';

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative py-14 sm:py-28 border-t border-white/[0.06] overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(560px,100vw)] h-[300px] rounded-full bg-white/[0.018] blur-[120px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-[540px]">
            <p className="text-[13px] font-medium text-[#C49CFF] tracking-[0.04em] mb-3">
              Expertise & Stack
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-[clamp(1.9rem,3.4vw,2.85rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-white [text-wrap:balance]">
              Technologies I Use & Learn
            </h2>
          </div>
          <p className="text-[15px] leading-[1.6] text-[#9E9EAE] max-w-[42ch]">
            Organized honestly across frontend development, core programming, and tools. Labels are editable in your config anytime.
          </p>
        </Reveal>

        <div className="space-y-8 sm:space-y-10">
          {SKILL_CATEGORIES.map((category, catIdx) => (
            <Reveal
              key={category.id}
              delay={catIdx * 65}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start pt-8 first:pt-0 border-t first:border-t-0 border-white/[0.06]"
            >
              {/* Category description */}
              <div className="lg:col-span-4">
                <h3 className="font-[family-name:var(--font-display)] text-[19px] font-semibold text-white tracking-[-0.015em]">
                  {category.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.62] text-[#9A9AAA] max-w-[34ch]">
                  {category.description}
                </p>
              </div>

              {/* Glass tiles grid with restrained icons and honest editable stage label */}
              <div className="lg:col-span-8 grid grid-cols-1 min-[420px]:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-3.5">
                {category.items.map((skill) => (
                  <div
                    key={skill.id}
                    className="glass-tile group rounded-xl px-4 py-3.5 flex items-center gap-3 min-h-[60px] cursor-default"
                  >
                    <div className="w-8 h-8 rounded-lg bg-white/[0.03] border border-white/[0.08] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                      <TechIcon id={skill.id} className="w-[18px] h-[18px]" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[13.5px] font-medium text-[#E8E8F2] group-hover:text-white transition-colors truncate leading-tight">
                        {skill.name}
                      </p>
                      {skill.level && (
                        <p className="text-[11.5px] text-[#8E8E9E] mt-0.5 truncate leading-tight">
                          {skill.level}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
