import type { SkillItem, SocialLink } from '../data/portfolioData';

export function BrandMark({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1.5"
        y="1.5"
        width="29"
        height="29"
        rx="8"
        stroke="url(#brand-ring)"
        strokeWidth="1.4"
        fill="rgba(139, 53, 255, 0.08)"
      />
      <path
        d="M9.5 22.5L15.4 9.5H16.9L22.8 22.5M12 17.8H20.3"
        stroke="white"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="22.5" r="1.2" fill="#A86BFF" />
      <defs>
        <linearGradient id="brand-ring" x1="2" y1="2" x2="30" y2="30" gradientUnits="userSpaceOnUse">
          <stop stopColor="rgba(255,255,255,0.42)" />
          <stop offset="0.55" stopColor="rgba(139,53,255,0.65)" />
          <stop offset="1" stopColor="rgba(255,255,255,0.12)" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function SocialIcon({ id, className = 'w-4 h-4' }: { id: SocialLink['id']; className?: string }) {
  switch (id) {
    case 'github':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
        </svg>
      );
  }
}

export function TechIcon({ id, className = 'w-5 h-5' }: { id: SkillItem['id']; className?: string }) {
  switch (id) {
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#7CC8E8" strokeWidth="1.4" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="1.9" fill="#7CC8E8" stroke="none" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'nextjs':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" stroke="#E4E4EA" strokeWidth="1.4" />
          <path d="M8.8 16.2V8.2L16.8 18.2" stroke="#E4E4EA" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.2 8.2V12.8" stroke="#E4E4EA" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'typescript':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3.2" stroke="#6E9ED9" strokeWidth="1.4" fill="rgba(110,158,217,0.12)" />
          <path d="M7.5 10.5H12.5M10 10.5V16.8" stroke="#9EC0EB" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M16.8 11.4C16.2 10.7 15.2 10.4 14.3 10.7C13.4 11 13.3 12.1 14 12.8C14.7 13.4 16.1 13.5 16.7 14.4C17.2 15.2 16.8 16.4 15.7 16.7C14.8 17 13.8 16.6 13.2 16" stroke="#9EC0EB" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3.2" stroke="#D9C168" strokeWidth="1.4" fill="rgba(217,193,104,0.12)" />
          <path d="M10.8 10.2V15.4C10.8 16.5 9.9 17 8.9 16.8C8.3 16.7 7.8 16.3 7.5 15.8" stroke="#EAD58A" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M16.8 11.2C16.2 10.5 15.1 10.3 14.3 10.7C13.5 11.1 13.5 12.2 14.2 12.8C14.9 13.4 16.2 13.5 16.7 14.4C17.2 15.2 16.7 16.3 15.7 16.6C14.8 16.9 13.9 16.6 13.4 16" stroke="#EAD58A" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'html':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4.5 3.5H19.5L18.1 18.2L12 20.5L5.9 18.2L4.5 3.5Z" stroke="#D98A68" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M8.5 7.8H15.5L15.1 11.5H9.1L9.5 15L12 15.9L14.5 15L14.7 13.2" stroke="#E8AA8E" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'css':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4.5 3.5H19.5L18.1 18.2L12 20.5L5.9 18.2L4.5 3.5Z" stroke="#6E9ED9" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M8.4 7.8H15.6L14.9 15.1L12 16.1L9.1 15.1L8.9 13.1" stroke="#9EC0EB" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M9 11.3H15.1" stroke="#9EC0EB" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#6AC6CF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M6.8 11.2C7.6 8.3 9.4 7 12.1 7.2C14.8 7.5 15.2 9.9 17.2 10.3C18.5 10.5 19.6 9.9 20.3 8.8" />
          <path d="M3.7 15.4C4.5 12.5 6.3 11.2 9 11.4C11.7 11.7 12.1 14.1 14.1 14.5C15.4 14.7 16.5 14.1 17.2 13" />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 3.5C8.5 3.5 8.5 5 8.5 6.8V8.8H14.5V9.6H6.8C4.8 9.6 3.5 11.1 3.5 13.5C3.5 15.9 4.8 17.2 6.8 17.2H8.2V14.8C8.2 13.1 9.5 12 11.2 12H14.8C16.2 12 17.2 11 17.2 9.6V6.8C17.2 4.8 15.5 3.5 12 3.5Z" stroke="#7AA6D6" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M12 20.5C15.5 20.5 15.5 19 15.5 17.2V15.2H9.5V14.4H17.2C19.2 14.4 20.5 12.9 20.5 10.5C20.5 8.1 19.2 6.8 17.2 6.8H15.8V9.2C15.8 10.9 14.5 12 12.8 12H9.2C7.8 12 6.8 13 6.8 14.4V17.2C6.8 19.2 8.5 20.5 12 20.5Z" stroke="#D9C168" strokeWidth="1.4" strokeLinejoin="round" opacity="0.85" />
          <circle cx="10.4" cy="6.2" r="0.8" fill="#7AA6D6" />
          <circle cx="13.6" cy="17.8" r="0.8" fill="#D9C168" />
        </svg>
      );
    case 'java':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M7.5 14C7.5 16.5 9.3 18.2 11.8 18.2C14.3 18.2 16 16.5 16 14H7.5Z" stroke="#D99173" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M16 14.6H17.4C18.5 14.6 19.2 15.3 19.2 16.2C19.2 17.1 18.5 17.8 17.4 17.8H15.5" stroke="#D99173" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M6.2 20.3H17.6" stroke="#85A7CC" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M10.4 11.2C10.4 9.8 12.2 9.4 12.2 7.8C12.2 6.7 11.4 6 10.6 5.2" stroke="#85A7CC" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M13.8 11.2C13.8 9.9 15.1 9.4 15.1 8.2C15.1 7.3 14.5 6.8 14 6.2" stroke="#85A7CC" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="4.8" y="4.8" width="14.4" height="14.4" rx="2.5" transform="rotate(45 12 12)" stroke="#D98368" strokeWidth="1.4" />
          <circle cx="12" cy="8.5" r="1.3" fill="#D98368" />
          <circle cx="12" cy="15.5" r="1.3" fill="#D98368" />
          <circle cx="15.2" cy="12" r="1.3" fill="#D98368" />
          <path d="M12 9.8V14.2M12.9 9.4L14.3 11.1" stroke="#D98368" strokeWidth="1.3" />
        </svg>
      );
    case 'github':
      return <SocialIcon id="github" className={`${className} text-[#E2E2E8]`} />;
    case 'firebase':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M5.5 17.5L8.2 4.8L12.1 11.7L15.8 7.5L18.5 17.5L12 21L5.5 17.5Z" stroke="#E0B462" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M5.5 17.5L12.1 11.7L18.5 17.5" stroke="#E08B55" strokeWidth="1.3" strokeLinejoin="round" opacity="0.85" />
        </svg>
      );
    case 'figma':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M9.5 4H12V9H9.5C8.1 9 7 7.9 7 6.5C7 5.1 8.1 4 9.5 4Z" stroke="#D98780" strokeWidth="1.4" />
          <path d="M12 4H14.5C15.9 4 17 5.1 17 6.5C17 7.9 15.9 9 14.5 9H12V4Z" stroke="#A88FE0" strokeWidth="1.4" />
          <path d="M9.5 9H12V14H9.5C8.1 14 7 12.9 7 11.5C7 10.1 8.1 9 9.5 9Z" stroke="#B68FE0" strokeWidth="1.4" />
          <circle cx="14.5" cy="11.5" r="2.5" stroke="#78BFE0" strokeWidth="1.4" />
          <path d="M9.5 14H12V16.8C12 18.2 10.9 19.3 9.5 19.3C8.1 19.3 7 18.2 7 16.8C7 15.3 8.1 14 9.5 14Z" stroke="#75CFA3" strokeWidth="1.4" />
        </svg>
      );
  }
}
