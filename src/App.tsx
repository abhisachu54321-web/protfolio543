import { useCallback, useEffect, useMemo, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ContactModal } from './components/ContactModal';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FooterPuzzle } from './components/FooterPuzzle';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import {
  INITIAL_PROJECTS,
  MOBILE_NAV_ITEMS,
  PORTFOLIO_PROFILE,
  type NavSectionId,
  type ProjectItem,
} from './data/portfolioData';

const FLAMES_SLOT_STORAGE_KEY = 'abhi543_flames_slot_v2';

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');
  const [customSlotOverride, setCustomSlotOverride] = useState<Partial<ProjectItem> | null>(
    () => {
      try {
        const raw = localStorage.getItem(FLAMES_SLOT_STORAGE_KEY);
        return raw ? (JSON.parse(raw) as Partial<ProjectItem>) : null;
      } catch {
        return null;
      }
    },
  );
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [contactOpen, setContactOpen] = useState(false);

  const projects = useMemo<ProjectItem[]>(() => {
    return INITIAL_PROJECTS.map((item) =>
      item.isEditableSlot && customSlotOverride
        ? { ...item, ...customSlotOverride }
        : item,
    );
  }, [customSlotOverride]);

  const selectedProject = useMemo(
    () => projects.find((p) => p.id === selectedProjectId) ?? null,
    [projects, selectedProjectId],
  );

  // Track the section nearest the top of the viewport for a reliable navbar highlight.
  useEffect(() => {
    const updateActiveSection = () => {
      const scrollPosition = window.scrollY + 112;
      let current: NavSectionId = 'home';

      for (const item of MOBILE_NAV_ITEMS) {
        const section = document.getElementById(item.id);
        if (section && section.offsetTop <= scrollPosition) {
          current = item.id;
        }
      }

      setActiveSection((previous) => (previous === current ? previous : current));
    };

    window.addEventListener('scroll', updateActiveSection, { passive: true });
    updateActiveSection();
    return () => window.removeEventListener('scroll', updateActiveSection);
  }, []);

  const scrollToSection = useCallback((id: NavSectionId) => {
    setActiveSection(id);
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      const navbarOffset = 96;
      const targetTop = Math.max(0, target.getBoundingClientRect().top + window.scrollY - navbarOffset);
      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    }
  }, []);

  const handleSaveCustomSlot = useCallback((updated: Partial<ProjectItem>) => {
    setCustomSlotOverride(updated);
    try {
      localStorage.setItem(FLAMES_SLOT_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota issues
    }
  }, []);

  const handleResetCustomSlot = useCallback(() => {
    setCustomSlotOverride(null);
    try {
      localStorage.removeItem(FLAMES_SLOT_STORAGE_KEY);
    } catch {
      // Ignore storage quota issues
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050507] text-[#F4F4F7]">
      {/* Fixed ambient depth backdrop so transparent liquid glass shows subtle color & gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 ambient-canvas"
      />

      <div className="relative z-10">
        <Navbar
          activeSection={activeSection}
          onNavigate={scrollToSection}
          onOpenContact={() => scrollToSection('contact')}
        />

        <main>
          <Hero
            profilePhoto={PORTFOLIO_PROFILE.profilePhotoUrl}
            onExploreWork={() => scrollToSection('projects')}
            onConnect={() => scrollToSection('contact')}
          />
          <AboutSection />
          <CapabilitiesSection />
          <SkillsSection />
          <ProjectsSection
            projects={projects}
            onSelectProject={(project) => setSelectedProjectId(project.id)}
          />
          <ContactSection onOpenContactModal={() => setContactOpen(true)} />
        </main>

        <FooterPuzzle />
        <Footer />
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProjectId(null)}
        onSaveCustomSlot={handleSaveCustomSlot}
        onResetCustomSlot={handleResetCustomSlot}
      />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}
