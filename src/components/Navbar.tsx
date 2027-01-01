import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import {
  MOBILE_NAV_ITEMS,
  NAV_ITEMS,
  PORTFOLIO_PROFILE,
  type NavSectionId,
} from '../data/portfolioData';

const ABHI543_LOGO_SRC = '/assets/aistudio/file_00000000b6088211b5e29b0354939f7c_a5d57eee.png';
// Update your exact Instagram profile URL in src/data/portfolioData.ts (socials -> instagram)
const INSTAGRAM_PROFILE_URL =
  PORTFOLIO_PROFILE.socials.find((s) => s.id === 'instagram')?.url ??
  'https://instagram.com/YOUR_INSTAGRAM_HANDLE';

interface NavbarProps {
  activeSection: NavSectionId;
  onNavigate: (id: NavSectionId) => void;
  onOpenContact: () => void;
}

export function Navbar({ activeSection, onNavigate, onOpenContact }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleLinkClick = (id: NavSectionId) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed inset-x-0 z-50 px-4 sm:px-6 pointer-events-none" style={{ top: 'max(1rem, env(safe-area-inset-top))' }}>
      <div className="mx-auto max-w-[1120px] pointer-events-auto">
        <div
          className={`glass-nav flex items-center justify-between gap-4 md:gap-8 h-[56px] sm:h-[60px] pl-2 pr-2 sm:pl-2 sm:pr-2.5 rounded-full transition-colors duration-200 ${
            scrolled ? 'border-white/15 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.2),0_16px_40px_-18px_rgba(0,0,0,0.85)]' : ''
          }`}
        >
          {/* Zone 1: Circular ABHI543 logo linking to Instagram */}
          <a
            href={INSTAGRAM_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Abhishek's Instagram profile"
            className="flex items-center justify-center w-[42px] h-[42px] sm:w-[46px] sm:h-[46px] rounded-full overflow-hidden shrink-0 bg-black border border-white/[0.15] hover:border-[#A86BFF]/55 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] transition-all duration-200 hover:scale-105 focus-visible:outline-offset-4"
          >
            <img
              src={ABHI543_LOGO_SRC}
              alt="ABHI543 logo"
              className="w-full h-full object-contain p-0.5 select-none"
            />
          </a>

          <span
            aria-hidden="true"
            className="mobile-brand-label md:hidden min-w-0 flex-1 px-2 text-center font-[family-name:var(--font-display)] text-[15px] font-medium italic tracking-[0.12em] text-[#F4F1FA] whitespace-nowrap"
          >
            Portfolio
          </span>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-[13.5px] font-medium"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer group ${
                    isActive ? 'text-white' : 'text-[#A0A0AC] hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] rounded-full bg-gradient-to-r from-[#8B35FF] to-[#C294FF] origin-left transition-transform duration-200 ${
                      isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-70'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary action + mobile toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenContact();
              }}
              className="hidden sm:inline-flex items-center gap-1.5 h-10 px-4 rounded-full text-[13px] font-medium text-white btn-violet whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Let’s Connect</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-panel"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-[#E4E4EA] hover:text-white hover:bg-white/8 transition-colors shrink-0 cursor-pointer"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {menuOpen && (
          <nav
            id="mobile-nav-panel"
            aria-label="Mobile navigation"
            className="mobile-nav-panel md:hidden mt-2.5 p-3 rounded-2xl flex flex-col gap-1"
          >
            {MOBILE_NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className={`flex items-center justify-between min-h-[44px] px-4 rounded-xl text-[14.5px] font-medium transition-colors text-left cursor-pointer ${
                    isActive
                      ? 'bg-[#8B35FF]/14 text-white'
                      : 'text-[#A8A8B3] hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="h-[1.5px] w-4 rounded-full bg-[#A86BFF]" aria-hidden="true" />
                  )}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenContact();
              }}
              className="sm:hidden mt-2 inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 rounded-xl text-[14px] font-medium text-white btn-violet cursor-pointer"
            >
              <span>Let’s Connect</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
