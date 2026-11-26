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
      { rootMargin: '-35% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const activeIndexNum =
    NAV_SECTIONS.find((s) => s.id === activeSection)?.num || '01';

  return (
    <div
      className="font-body min-h-screen relative selection:bg-amber-500/25"
      style={{
        background: p.bg,
        color: p.ink,
        transition: 'background 0.3s ease, color 0.3s ease',
      }}
    >
      {/* Subtle Museum Film Grain Texture */}
      <div
        className="fixed inset-0 pointer-events-none z-[1] editorial-grain"
        style={{ opacity: isDark ? 0.65 : 0.45 }}
      />

      {/* Top Architectural Navigation */}
      <TopNav
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        onOpenCommand={() => setCommandOpen(true)}
      />

      {/* Minimal Floating Editorial Chapter Spine (Desktop 2XL) */}
      <aside
        aria-label="Chapter progress"
        className="hidden 2xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-2.5"
      >
        <span
          className="font-mono-tech text-[10px] font-semibold"
          style={{ color: p.accent }}
        >
          {activeIndexNum}
        </span>
        <div
          className="w-[2px] h-28 rounded-full overflow-hidden"
          style={{ background: p.border }}
        >
          <div
            className="w-full rounded-full transition-all duration-150"
            style={{
              height: `${Math.max(12, scrollProgress)}%`,
              background: p.accent,
            }}
          />
        </div>
        <span
          className="font-mono-tech text-[10px]"
          style={{ color: p.inkMuted }}
        >
          07
        </span>
      </aside>

      {/* Main Content Flow */}
      <main className="relative z-[2]">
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
