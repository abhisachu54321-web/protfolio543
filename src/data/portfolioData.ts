import portraitImage from '../assets/images/abhishek_portrait.webp';
import sculptureImage from '../assets/images/hero_glass_sculpture_1798641992458.jpg';
import auraflowImage from '../assets/images/project_auraflow_1798641994073.jpg';
import lazyBeeImage from '../assets/images/project_lazy_hazy_bee_1798643610206.jpg';
import timetableImage from '../assets/images/project_timetable_generator_1798643610468.jpg';
import auraAiImage from '../assets/images/project_aura_ai_1798643611814.jpg';
import kallanumImage from '../assets/images/project_kallanum_policum_1798643611834.jpg';
import customProjectImage from '../assets/images/project_custom_slot_1798641997832.jpg';

export interface SocialLink {
  id: 'github' | 'linkedin' | 'instagram';
  label: string;
  handle: string;
  url: string;
}

export interface TimelineEntry {
  id: string;
  period: string;
  title: string;
  description: string;
}

export interface PersonalHighlight {
  id: string;
  label: string;
  value: string;
}

export interface CapabilityItem {
  id: 'web' | 'uiux' | 'apps' | 'ai' | 'software';
  title: string;
  description: string;
  focus: string;
}

export interface SkillItem {
  name: string;
  level?: string;
  id:
    | 'react'
    | 'nextjs'
    | 'typescript'
    | 'javascript'
    | 'html'
    | 'css'
    | 'tailwind'
    | 'python'
    | 'java'
    | 'git'
    | 'github'
    | 'firebase'
    | 'figma';
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  items: SkillItem[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  status: string;
  year: string;
  technologies: string[];
  image: string;
  imageAlt: string;
  githubUrl: string;
  liveUrl: string;
  highlights: string[];
  isEditableSlot?: boolean;
  layout: 'wide' | 'standard';
}

/**
 * Editable portfolio configuration for ABHI543 (Abhishek S.).
 * Update your personal photo path, links, email, CV URL, story, capabilities, skills, and project details here.
 */
export const PORTFOLIO_PROFILE = {
  brand: 'ABHI543',
  footerMark: 'ABHI543',
  greeting: "HELLO, I'M",
  name: 'Abhishek S.',
  subtitle: 'Developer · Creator · Problem Solver',
  heroDescription:
    'I build digital products, experiment with emerging technology, and turn practical ideas into clean, working applications.',
  // Place your real photograph inside /src/assets/images/ and set its path here
  // (e.g. '/src/assets/images/abhishek_portrait.jpg'), or upload directly in the hero preview.
  profilePhotoUrl: portraitImage,
  heroSculptureImage: sculptureImage,
  heroFloatingLabel: 'Build · Innovate · Grow',
  email: 'as9532382@gmail.com',
  location: 'Kerala, India',
  cvUrl: '', // Paste a direct PDF link here when ready; empty falls back to the built-in CV preview & download.
  about: {
    eyebrow: 'My Story',
    heading: 'Learning by building real things.',
    paragraphs: [
      'I’m Abhishek S., a B.Tech Computer Science student and independent builder exploring how code, thoughtful interfaces, and AI tools come together to solve everyday problems.',
      'Most of my learning happens hands-on—starting with a practical question, sketching how an app or interface should feel, and iterating until it becomes something usable and clear.',
    ],
    interests: [
      'Software Development',
      'Interface Design',
      'AI Experiments',
      'Product Thinking',
      'Problem Solving',
    ],
    education: {
      degree: 'B.Tech in Computer Science & Engineering',
      curriculum: 'KTU 2024 Scheme',
      period: '2024 — 2028',
      note: 'Building a strong foundation across programming, data structures, systems, and software craft.',
    },
    timeline: [
      {
        id: 'foundations',
        period: '2024',
        title: 'Started B.Tech Computer Science',
        description:
          'Joined the KTU 2024 Scheme cohort and began building fundamentals in programming, problem solving, and core computer science.',
      },
      {
        id: 'web-craft',
        period: '2025',
        title: 'Exploring Web & Interface Design',
        description:
          'Moved from coursework into independent web projects—learning modern frontend workflows, responsive layouts, and clean UI craft.',
      },
      {
        id: 'current-builds',
        period: '2026',
        title: 'Building Practical Apps & AI Experiments',
        description:
          'Working across personal finance tools, academic scheduling, multiplayer web games, and personal AI-assistant experiments.',
      },
    ] as TimelineEntry[],
    // Editable personal highlights — honest and free of fabricated metrics.
    highlights: [
      { id: 'focus', label: 'Current Focus', value: 'Web Apps & AI Experiments' },
      { id: 'approach', label: 'Approach', value: 'Learn by Shipping' },
      { id: 'education', label: 'Program', value: 'B.Tech CSE · KTU 2024' },
    ] as PersonalHighlight[],
  },
  capabilities: [
    {
      id: 'web',
      title: 'Web Development',
      description:
        'Building responsive, clean websites and web applications with modern frontend workflows and attention to usability.',
      focus: 'Responsive layouts · Component structure',
    },
    {
      id: 'uiux',
      title: 'UI/UX & Interface Design',
      description:
        'Designing uncluttered interfaces with clear visual hierarchy, dark-mode contrast, and thoughtful interaction states.',
      focus: 'Wireframing · Visual systems · Figma',
    },
    {
      id: 'apps',
      title: 'Application Development',
      description:
        'Turning everyday ideas into focused digital applications—from personal finance tracking to interactive multiplayer games.',
      focus: 'Product flow · State & persistence',
    },
    {
      id: 'ai',
      title: 'AI Assistant Experiments',
      description:
        'Exploring practical ways to integrate AI concepts into helpful personal tools and workflows through hands-on prototyping.',
      focus: 'Prompt workflows · Prototyping',
    },
    {
      id: 'software',
      title: 'Practical Software Projects',
      description:
        'Writing clean, maintainable utilities like academic timetable scheduling tools aimed at solving real student problems.',
      focus: 'Problem solving · Iteration',
    },
  ] as CapabilityItem[],
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      handle: '@abhisachu54321-web',
      url: 'https://github.com/abhisachu54321-web',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'Abhishek S.',
      url: 'https://www.linkedin.com/in/abhishek-s-a4511a340/',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@abhishek.s543',
      url: 'https://www.instagram.com/abhishek.s543/',
    },
  ] as SocialLink[],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    description: 'Technologies I use and continue sharpening to craft responsive, modern web interfaces.',
    items: [
      { name: 'React', id: 'react', level: 'Building with' },
      { name: 'Next.js', id: 'nextjs', level: 'Exploring' },
      { name: 'TypeScript', id: 'typescript', level: 'Learning' },
      { name: 'JavaScript', id: 'javascript', level: 'Building with' },
      { name: 'HTML', id: 'html', level: 'Comfortable' },
      { name: 'CSS', id: 'css', level: 'Comfortable' },
      { name: 'Tailwind CSS', id: 'tailwind', level: 'Building with' },
    ],
  },
  {
    id: 'languages',
    title: 'Programming',
    description: 'Core languages I study and apply for problem solving and software foundations.',
    items: [
      { name: 'Python', id: 'python', level: 'Building with' },
      { name: 'Java', id: 'java', level: 'Coursework' },
    ],
  },
  {
    id: 'workflow',
    title: 'Tools & Design',
    description: 'Version control, cloud services, and design tools supporting my workflow.',
    items: [
      { name: 'Git', id: 'git', level: 'Using regularly' },
      { name: 'GitHub', id: 'github', level: 'Using regularly' },
      { name: 'Firebase', id: 'firebase', level: 'Exploring' },
      { name: 'Figma', id: 'figma', level: 'Prototyping' },
    ],
  },
];

export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 'auraflow',
    index: '01',
    title: 'AuraFlow',
    subtitle: 'Personal Finance & Money Management',
    description:
      'A personal finance and money-management application designed to help track spending and manage everyday finances clearly.',
    longDescription:
      'AuraFlow is a personal finance and money-management application focused on keeping spending awareness simple, structured, and easy to revisit day to day.',
    status: 'Application',
    year: '2026',
    technologies: [],
    image: auraflowImage,
    imageAlt: 'AuraFlow dark minimalist glass finance preview',
    githubUrl: '',
    liveUrl: '',
    highlights: [
      'Add your Live Demo and Source Code URLs in src/data/portfolioData.ts',
      'Add the exact technology stack used for this build',
    ],
    layout: 'wide',
  },
  {
    id: 'lazy-hazy-bee',
    index: '02',
    title: 'Lazy Hazy Bee',
    subtitle: 'Website Project',
    description: 'Website project.',
    longDescription: 'Lazy Hazy Bee is a website project by ABHI543.',
    status: 'Website',
    year: '2026',
    technologies: [],
    image: lazyBeeImage,
    imageAlt: 'Lazy Hazy Bee website project preview visual',
    githubUrl: '',
    liveUrl: 'https://lazyhazybee.vercel.app/',
    highlights: ['Live website deployed on Vercel'],
    layout: 'standard',
  },
  {
    id: 'timetable-generator',
    index: '03',
    title: 'Timetable Generator',
    subtitle: 'Academic Scheduling Tool',
    description:
      'A tool for academic timetable creation and scheduling built to simplify organizing classes and schedules.',
    longDescription:
      'Timetable Generator is a practical academic scheduling tool focused on simplifying timetable creation and organization.',
    status: 'Tool',
    year: '2026',
    technologies: [],
    image: timetableImage,
    imageAlt: 'Timetable Generator layered smoked glass schedule grid visual',
    githubUrl: '',
    liveUrl: '',
    highlights: [
      'Focused on academic timetable creation and scheduling',
      'Update with stack tags and links in portfolioData.ts',
    ],
    layout: 'standard',
  },
  {
    id: 'aura-ai',
    index: '04',
    title: 'Aura AI',
    subtitle: 'Personal AI Assistant Concept',
    description:
      'A personal AI assistant concept exploring natural interaction, everyday assistance, and potential offline AI capabilities.',
    longDescription:
      'Aura AI is a work-in-progress personal AI assistant concept exploring natural interaction, everyday assistance, and potential offline AI capabilities. Planned features are still in exploration and not yet implemented.',
    status: 'Concept · WIP',
    year: '2026',
    technologies: [],
    image: auraAiImage,
    imageAlt: 'Aura AI translucent crystalline sphere with violet filaments',
    githubUrl: '',
    liveUrl: 'https://abhisachu54321-web.github.io/AURA_AI/',
    highlights: [
      'Concept & work in progress — planned features are not yet implemented',
      'Exploring natural interaction, everyday assistance, and potential offline AI capabilities',
    ],
    layout: 'wide',
  },
  {
    id: 'kallanum-policum',
    index: '05',
    title: 'Kallanum Policum',
    subtitle: 'Multiplayer Party Game',
    description: 'A digital multiplayer party game.',
    longDescription:
      'Kallanum Policum is a digital multiplayer party game inspired by the classic Kallanum Policum experience.',
    status: 'Game',
    year: '2026',
    technologies: [],
    image: kallanumImage,
    imageAlt: 'Kallanum Policum dark glass playing cards still life',
    githubUrl: '',
    liveUrl: 'https://kallanumpoliceum543.vercel.app/',
    highlights: ['Digital multiplayer party game'],
    layout: 'standard',
  },
  {
    id: 'flames',
    index: '06',
    title: 'Flames',
    subtitle: 'Interactive Compatibility Game',
    description:
      'A fun, interactive FLAMES compatibility game that turns two names into a playful result using the classic FLAMES concept.',
    longDescription:
      'Flames is a fun, interactive FLAMES compatibility game that turns two names into a playful result using the classic FLAMES concept.',
    status: 'Game',
    year: '2026',
    technologies: [],
    image: customProjectImage,
    imageAlt: 'Minimal smoked glass prism representing the Flames project',
    githubUrl: '',
    liveUrl: 'https://flamesgame543.vercel.app/',
    highlights: ['Interactive classic FLAMES compatibility game'],
    layout: 'wide',
  },
];

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'My Story' },
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'skills', label: 'Expertise' },
  { id: 'projects', label: 'Projects' },
] as const;

export const MOBILE_NAV_ITEMS = [
  ...NAV_ITEMS,
  { id: 'contact', label: 'Contact' },
] as const;

export type NavSectionId = (typeof MOBILE_NAV_ITEMS)[number]['id'];
