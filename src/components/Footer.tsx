import { ArrowUp } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/[0.06] py-9 sm:py-11">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10 flex flex-col sm:flex-row items-center justify-between gap-5">
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-[13px] text-[#8E8E9C] text-center sm:text-left">
          <span>© 2026 {PORTFOLIO_PROFILE.footerMark}. All rights reserved.</span>
        </div>

        <p className="text-[13px] font-medium tracking-[0.06em] text-[#C8C8D4] flex items-center gap-2.5">
          <span>Dream</span>
          <span aria-hidden="true" className="text-[#8B35FF]">·</span>
          <span>Code</span>
          <span aria-hidden="true" className="text-[#8B35FF]">·</span>
          <span>Build</span>
        </p>

        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="inline-flex items-center gap-2 h-9 px-3.5 rounded-full text-[12.5px] font-medium text-[#C8C8D6] hover:text-white glass-button cursor-pointer whitespace-nowrap shrink-0"
        >
          <span>Back to top</span>
          <ArrowUp className="w-3.5 h-3.5 text-[#B892FF]" aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
