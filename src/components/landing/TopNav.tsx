import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Monitor,
  ChevronDown,
  Film,
  Moon,
  Sun,
  Command,
  Menu,
  X,
  ArrowUpRight,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { getPalette, NAV_SECTIONS } from './themeTokens';

const WindowsLogo = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
    <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-13.051-1.8" />
  </svg>
);

const AppleLogo = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
  </svg>
);

interface TopNavProps {
  activeSection: string;
  scrollProgress: number;
  onOpenCommand: () => void;
}

export const TopNav = ({ activeSection, scrollProgress, onOpenCommand }: TopNavProps) => {
  const navigate = useNavigate();
  const { isDark, toggleTheme } = useTheme();
  const p = getPalette(isDark);

  const [showUI, setShowUI] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) {
        setShowUI(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const uiModes = [
    { label: 'macOS Mode', sub: 'Desktop workspace UI', path: '/macos', icon: <AppleLogo />, bg: '#18181b' },
    { label: 'Windows 11 Mode', sub: 'Interactive Win OS UI', path: '/windows', icon: <WindowsLogo />, bg: '#0078d4' },
    {
      label: 'Cinematic Mode',
      sub: 'Motion showcase UI',
      path: '/cinematic',
      icon: <Film size={12} />,
      bg: 'linear-gradient(135deg, #f09a36, #7c3aed)',
    },
  ];

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: scrolled
            ? isDark
              ? 'rgba(10, 10, 12, 0.86)'
              : 'rgba(246, 244, 239, 0.88)'
            : isDark
              ? 'rgba(10, 10, 12, 0.65)'
              : 'rgba(246, 244, 239, 0.72)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderBottom: `1px solid ${p.border}`,
          transition: 'background 0.3s ease, border-color 0.3s ease',
        }}
      >
        {/* Reading Progress Hairline */}
        <div
          style={{
            position: 'absolute',
            bottom: -1,
            left: 0,
            height: 2,
            width: `${scrollProgress}%`,
            background: `linear-gradient(90deg, ${p.accent}, #fbbf24)`,
            transition: 'width 0.12s linear',
            pointerEvents: 'none',
          }}
        />

        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-4">
          {/* Brand Monogram */}
          <a
            href="#home"
            className="flex items-center gap-2.5 group"
            style={{ textDecoration: 'none' }}
          >
            <span
              className="w-7 h-7 rounded-md flex items-center justify-center font-editorial italic text-lg leading-none transition-transform duration-300 group-hover:-rotate-6"
              style={{
                background: p.accent,
                color: p.accentInk,
              }}
            >
              A
            </span>
            <span
              className="font-bold tracking-tight text-base"
              style={{ color: p.ink, letterSpacing: '-0.03em' }}
            >
              Aarvieve<span style={{ color: p.accent }}>.</span>
            </span>
            <span
              className="hidden xl:inline-block font-mono-tech text-[10px] uppercase tracking-[0.16em] pl-2.5 ml-1"
              style={{
                color: p.inkMuted,
                borderLeft: `1px solid ${p.border}`,
              }}
            >
              Vol. 2026
            </span>
          </a>

          {/* Editorial Numbered Nav */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary Navigation">
            {NAV_SECTIONS.slice(0, 6).map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="relative px-3 py-1.5 rounded-full flex items-center gap-1.5 text-[13px] transition-all duration-200"
                  style={{
                    color: isActive ? p.ink : p.inkSecondary,
                    background: isActive ? p.bgSubtle : 'transparent',
                    border: isActive ? `1px solid ${p.border}` : '1px solid transparent',
                    textDecoration: 'none',
                    fontWeight: isActive ? 600 : 500,
                  }}
                >
                  <span
                    className="font-mono-tech text-[10px]"
                    style={{ color: isActive ? p.accent : p.inkMuted }}
                  >
                    {item.num}
                  </span>
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            {/* Command Palette Trigger */}
            <button
              onClick={onOpenCommand}
              className="hidden sm:inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs transition-all duration-200 hover:opacity-90"
              style={{
                background: p.bgSubtle,
                border: `1px solid ${p.border}`,
                color: p.inkSecondary,
                cursor: 'pointer',
              }}
              title="Open Quick Command Palette (Ctrl+K)"
            >
              <Command size={12} style={{ color: p.accent }} />
              <span className="hidden xl:inline text-[11px] font-medium">Jump</span>
              <kbd
                className="font-mono-tech text-[10px] px-1.5 py-0.5 rounded"
                style={{
                  background: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(20,20,19,0.06)',
                  color: p.inkMuted,
                }}
              >
                ⌘K
              </kbd>
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200"
              style={{
                background: p.bgSubtle,
                border: `1px solid ${p.border}`,
                color: isDark ? '#f09a36' : '#4b4944',
                cursor: 'pointer',
              }}
              aria-label={isDark ? 'Switch to Light Archival Mode' : 'Switch to Dark Obsidian Mode'}
              title={isDark ? 'Light Archival Mode' : 'Dark Obsidian Mode'}
            >
              {isDark ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            {/* UI Mode Switcher */}
            <div ref={dropRef} className="relative hidden md:block">
              <button
                onClick={() => setShowUI((v) => !v)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all duration-200"
                style={{
                  background: showUI ? p.accentSoft : p.bgSubtle,
                  border: `1px solid ${showUI ? p.accentBorder : p.border}`,
                  color: showUI ? p.accent : p.inkSecondary,
                  cursor: 'pointer',
                }}
              >
                <Monitor size={13} />
                <span>UI Mode</span>
                <ChevronDown
                  size={11}
                  style={{
                    transition: 'transform 0.2s ease',
                    transform: showUI ? 'rotate(180deg)' : 'none',
                  }}
                />
              </button>

              {showUI && (
                <div
                  className="absolute right-0 mt-2 w-60 rounded-2xl overflow-hidden shadow-2xl animate-dropdown"
                  style={{
                    background: p.bgElevated,
                    border: `1px solid ${p.borderStrong}`,
                    boxShadow: isDark
                      ? '0 24px 60px rgba(0, 0, 0, 0.7)'
                      : '0 24px 50px rgba(20, 20, 19, 0.14)',
                  }}
                >
                  <div
                    className="px-4 py-2.5 font-mono-tech text-[10px] uppercase tracking-[0.16em]"
                    style={{
                      color: p.inkMuted,
                      borderBottom: `1px solid ${p.border}`,
                    }}
                  >
                    Switch Environment
                  </div>
                  <div className="p-1.5">
                    {uiModes.map((mode) => (
                      <button
                        key={mode.path}
                        onClick={() => {
                          navigate(mode.path);
                          setShowUI(false);
                        }}
                        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors"
                        style={{
                          background: 'transparent',
                          border: 'none',
                          cursor: 'pointer',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = p.bgSubtle;
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = 'transparent';
                        }}
                      >
                        <span
                          className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-white"
                          style={{ background: mode.bg }}
                        >
                          {mode.icon}
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs font-semibold" style={{ color: p.ink }}>
                            {mode.label}
                          </div>
                          <div className="text-[11px]" style={{ color: p.inkMuted }}>
                            {mode.sub}
                          </div>
                        </div>
                        <ArrowUpRight size={13} className="ml-auto" style={{ color: p.inkMuted }} />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Direct CTA */}
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-all duration-200 hover:-translate-y-0.5"
              style={{
                background: p.ink,
                color: p.bg,
                textDecoration: 'none',
              }}
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight size={13} />
            </a>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden w-9 h-9 rounded-lg flex items-center justify-center"
              style={{
                background: p.bgSubtle,
                border: `1px solid ${p.border}`,
                color: p.ink,
                cursor: 'pointer',
              }}
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[120] lg:hidden flex flex-col justify-between p-6 pt-20 animate-modal-rise"
          style={{
            background: isDark ? 'rgba(10, 10, 12, 0.97)' : 'rgba(246, 244, 239, 0.98)',
            backdropFilter: 'blur(20px)',
          }}
        >
          <button
            onClick={() => setMobileOpen(false)}
            className="absolute top-4 right-5 w-10 h-10 rounded-lg flex items-center justify-center"
            style={{
              background: p.bgSubtle,
              border: `1px solid ${p.border}`,
              color: p.ink,
            }}
            aria-label="Close Menu"
          >
            <X size={18} />
          </button>

          <div className="flex flex-col divide-y" style={{ borderColor: p.border }}>
            {NAV_SECTIONS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className="py-4 flex items-baseline justify-between"
                style={{ textDecoration: 'none', borderColor: p.border }}
              >
                <span className="font-editorial italic text-3xl" style={{ color: p.ink }}>
                  {item.label}
                </span>
                <span className="font-mono-tech text-xs" style={{ color: p.accent }}>
                  /{item.num}
                </span>
              </a>
            ))}
          </div>

          <div className="space-y-3 pt-4" style={{ borderTop: `1px solid ${p.border}` }}>
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em]" style={{ color: p.inkMuted }}>
              Explore Alternate OS Modes
            </div>
            <div className="grid grid-cols-3 gap-2">
              {uiModes.map((m) => (
                <button
                  key={m.path}
                  onClick={() => {
                    setMobileOpen(false);
                    navigate(m.path);
                  }}
                  className="p-2.5 rounded-xl flex flex-col items-center gap-1.5 text-[11px] font-semibold"
                  style={{
                    background: p.bgElevated,
                    border: `1px solid ${p.border}`,
                    color: p.ink,
                  }}
                >
                  <span
                    className="w-7 h-7 rounded-md flex items-center justify-center text-white"
                    style={{ background: m.bg }}
                  >
                    {m.icon}
                  </span>
                  <span className="truncate w-full text-center">{m.label.replace(' Mode', '')}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
