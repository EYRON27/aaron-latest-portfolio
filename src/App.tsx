import { useState, useEffect } from 'react';
import { useTheme } from './context/ThemeContext';
import {
  TopNav,
  CommandPalette,
  HeroSection,
  AboutSection,
  CraftSection,
  ExperienceSection,
  ProjectsSection,
  EducationSection,
  ContactSection,
  getPalette,
  NAV_SECTIONS,
} from './components/landing';

export default function App() {
  const { isDark } = useTheme();
  const p = getPalette(isDark);

  const [activeSection, setActiveSection] = useState<string>('home');
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [commandOpen, setCommandOpen] = useState<boolean>(false);

  // Global Cmd+K / Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Scroll progress tracking
  useEffect(() => {
    const onScroll = () => {
      const top = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? Math.min(100, Math.max(0, (top / max) * 100)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Active section observer
  useEffect(() => {
    const sections = NAV_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-32% 0px -52% 0px', threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className="font-body min-h-screen relative selection:bg-amber-500/25"
      style={{
        background: p.bg,
        color: p.ink,
        transition: 'background 0.3s ease, color 0.3s ease',
      }}
    >
      {/* Subtle Film Grain Texture */}
      <div
        className="fixed inset-0 pointer-events-none z-[1] editorial-grain"
        style={{ opacity: isDark ? 0.65 : 0.4 }}
      />

      {/* Left Architectural Spine + Floating Top Telemetry Capsule + Floating Bottom Dock */}
      <TopNav
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        onOpenCommand={() => setCommandOpen(true)}
      />

      {/* Main Content Canvas (offset cleanly for Left Architectural Spine on lg+) */}
      <main className="relative z-[2] lg:pl-[68px]">
        <HeroSection />
        <AboutSection />
        <CraftSection />
        <ExperienceSection />
        <ProjectsSection />
        <EducationSection />
        <ContactSection />
      </main>

      {/* Global Interactive Command Palette (⌘K) */}
      <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} />
    </div>
  );
}
