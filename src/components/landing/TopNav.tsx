import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Monitor,
  ChevronDown,
  Film,
  Moon,
  Sun,
  Command,
  Compass,
  Clock,
  ArrowUpRight,
  Menu,
  X,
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
  const [phtTime, setPhtTime] = useState('');
  const dropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateTime = () => {
      setPhtTime(
        new Date().toLocaleTimeString('en-US', {
          timeZone: 'Asia/Manila',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        })
      );
    };
    updateTime();
    const id = setInterval(updateTime, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) {
        setShowUI(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  const uiModes = [
    { label: 'macOS Mode', sub: 'Mac-style UI', path: '/macos', icon: <AppleLogo />, bg: '#1a1a1a' },
    { label: 'Windows Mode', sub: 'Win 11-style', path: '/windows', icon: <WindowsLogo />, bg: '#0078d4' },
    {
      label: 'Cinematic Mode',
      sub: 'Animated full UI',
      path: '/cinematic',
      icon: <Film size={12} />,
      bg: 'linear-gradient(135deg,#f59e0b,#7c3aed)',
    },
  ];

  const activeNum = NAV_SECTIONS.find((s) => s.id === activeSection)?.num || '01';

  return (
    <>
      {/* ── 1. PERSISTENT LEFT ARCHITECTURAL STUDIO SPINE (Desktop lg+) ── */}
      <aside
        aria-label="Studio navigation rail"
        className="hidden lg:flex fixed left-0 top-0 bottom-0 w-[68px] z-[95] flex-col items-center justify-between py-6"
        style={{
          background: isDark ? 'rgba(8, 8, 10, 0.92)' : 'rgba(244, 241, 234, 0.94)',
          backdropFilter: 'blur(18px)',
          borderRight: `1px solid ${p.border}`,
        }}
      >
        {/* Top Vertical Brand Monogram */}
        <a
          href="#home"
          className="flex flex-col items-center gap-3 group"
          style={{ textDecoration: 'none' }}
          title="Aarvieve."
        >
          <span
            className="w-9 h-9 rounded-xl flex items-center justify-center font-editorial italic text-xl transition-transform duration-300 group-hover:rotate-6"
            style={{
              background: p.accent,
              color: p.accentInk,
              boxShadow: isDark ? '0 8px 24px -6px rgba(245,158,11,0.5)' : 'none',
            }}
          >
            A
          </span>
          <span
            className="font-mono-tech text-[10px] font-bold tracking-[0.26em] uppercase"
            style={{
              writingMode: 'vertical-rl',
              transform: 'rotate(180deg)',
              color: p.ink,
            }}
          >
            Aarvieve<span style={{ color: p.accent }}>.</span>
          </span>
        </a>

        {/* Middle Vertical Chapter Elevation Rail */}
        <nav className="flex flex-col items-center gap-2.5 my-auto relative" aria-label="Chapters">
          {NAV_SECTIONS.map((sec) => {
            const isActive = activeSection === sec.id;
            return (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="group relative flex items-center justify-center w-9 h-8"
                style={{ textDecoration: 'none' }}
                aria-label={sec.label}
              >
                <span
                  className="block rounded-full transition-all duration-300"
                  style={{
                    width: isActive ? 22 : 10,
                    height: isActive ? 3 : 2,
                    background: isActive ? p.accent : p.borderStrong,
                    boxShadow: isActive ? `0 0 12px ${p.accent}` : 'none',
                  }}
                />
                {/* Slide-out Architectural Label Tooltip */}
                <span
                  className="pointer-events-none opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 absolute left-[52px] px-3 py-1.5 rounded-lg whitespace-nowrap flex items-center gap-2 font-mono-tech text-[11px] font-semibold shadow-xl"
                  style={{
                    background: p.bgElevated,
                    border: `1px solid ${isActive ? p.accentBorder : p.borderStrong}`,
                    color: p.ink,
                  }}
                >
                  <span style={{ color: p.accent }}>{sec.num}</span>
                  <span>{sec.label}</span>
                </span>
              </a>
            );
          })}

          {/* Vertical Progress Readout */}
          <div className="pt-3 flex flex-col items-center gap-1.5">
            <div className="w-[2px] h-10 rounded-full overflow-hidden" style={{ background: p.border }}>
              <div
                className="w-full rounded-full transition-all duration-150"
                style={{ height: `${Math.max(10, scrollProgress)}%`, background: p.accent }}
              />
            </div>
            <span className="font-mono-tech text-[9px] font-bold" style={{ color: p.accent }}>
              {activeNum}
            </span>
          </div>
        </nav>

        {/* Bottom Spine Controls */}
        <div className="flex flex-col items-center gap-2">
          <button
            onClick={onOpenCommand}
            className="w-9 h-9 rounded-xl flex items-center justify-center transition-all hover:scale-105"
            style={{
              background: p.bgSubtle,
              border: `1px solid ${p.border}`,
              color: p.inkSecondary,
              cursor: 'pointer',
            }}
            title="Command Palette (Ctrl+K)"
            aria-label="Open Command Palette"
          >
            <Command size={14} />
          </button>

          <button
            onClick={toggleTheme}
            className="w-9 h-9 rounded-xl flex items-center justify-center transition-all hover:scale-105"
            style={{
              background: p.bgSubtle,
              border: `1px solid ${p.border}`,
              color: isDark ? p.accent : p.inkSecondary,
              cursor: 'pointer',
            }}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle Theme"
          >
            {isDark ? <Sun size={14} /> : <Moon size={14} />}
          </button>
        </div>
      </aside>

      {/* ── 2. FLOATING TOP TELEMETRY CAPSULE (Not a full-width top bar!) ── */}
      <div className="fixed top-3.5 left-3.5 right-3.5 lg:left-[88px] lg:right-6 z-[90] pointer-events-none flex items-center justify-between gap-3">
        {/* Left: Live Coordinates & PHT Clock Capsule (Mobile shows Brand) */}
        <div
          className="pointer-events-auto flex items-center gap-3 px-3.5 py-2 rounded-full"
          style={{
            background: isDark ? 'rgba(16, 16, 20, 0.82)' : 'rgba(255, 255, 255, 0.88)',
            backdropFilter: 'blur(16px)',
            border: `1px solid ${p.borderStrong}`,
            boxShadow: isDark
              ? '0 10px 30px -10px rgba(0,0,0,0.7)'
              : '0 10px 26px -10px rgba(20,20,19,0.12)',
          }}
        >
          <a
            href="#home"
            className="lg:hidden font-extrabold text-sm tracking-tight"
            style={{ color: p.ink, textDecoration: 'none' }}
          >
            Aarvieve<span style={{ color: p.accent }}>.</span>
          </a>

          <div className="hidden sm:flex items-center gap-2 font-mono-tech text-[10.5px] uppercase tracking-[0.06em]" style={{ color: p.inkSecondary }}>
            <Compass size={12} style={{ color: p.accent }} />
            <span className="hidden xl:inline">14.6760° N, 121.0437° E ·</span>
            <span>QUEZON CITY, PH</span>
          </div>

          <span className="hidden sm:inline-block w-px h-3.5" style={{ background: p.borderStrong }} />

          <div className="hidden md:flex items-center gap-1.5 font-mono-tech text-[10.5px] font-semibold" style={{ color: p.ink }}>
            <Clock size={11} style={{ color: p.accent }} />
            <span>{phtTime || '12:00:00 PM'} PHT</span>
          </div>

          <div
            className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-mono-tech text-[10px] font-bold uppercase tracking-wider"
            style={{
              background: p.emeraldSoft,
              border: `1px solid ${isDark ? 'rgba(52,211,153,0.3)' : 'rgba(5,150,105,0.25)'}`,
              color: p.emerald,
            }}
          >
            <span className="relative flex w-1.5 h-1.5">
              <span className="absolute inset-0 rounded-full animate-beacon" style={{ background: p.emerald }} />
              <span className="relative w-1.5 h-1.5 rounded-full" style={{ background: p.emerald }} />
            </span>
            <span>Available</span>
          </div>
        </div>

        {/* Right: UI Mode Switcher + Let's Chat Capsule */}
        <div
          className="pointer-events-auto flex items-center gap-1.5 p-1.5 rounded-full"
          style={{
            background: isDark ? 'rgba(16, 16, 20, 0.82)' : 'rgba(255, 255, 255, 0.88)',
            backdropFilter: 'blur(16px)',
            border: `1px solid ${p.borderStrong}`,
            boxShadow: isDark
              ? '0 10px 30px -10px rgba(0,0,0,0.7)'
              : '0 10px 26px -10px rgba(20,20,19,0.12)',
          }}
        >
          {/* Mobile Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="lg:hidden w-8 h-8 rounded-full flex items-center justify-center"
            style={{
              background: p.bgSubtle,
              border: 'none',
              color: isDark ? p.accent : p.inkSecondary,
              cursor: 'pointer',
            }}
            aria-label="Toggle Theme"
          >
            {isDark ? <Sun size={14} /> : <Moon size={14} />}
          </button>

          {/* UI Mode Dropdown */}
          <div ref={dropRef} className="relative">
            <button
              onClick={() => setShowUI((v) => !v)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all"
              style={{
                background: showUI ? p.accentSoft : p.bgSubtle,
                border: `1px solid ${showUI ? p.accentBorder : 'transparent'}`,
                color: showUI ? p.accent : p.ink,
                cursor: 'pointer',
              }}
            >
              <Monitor size={12} style={{ color: p.accent }} />
              <span className="hidden sm:inline">UI Mode</span>
              <ChevronDown
                size={11}
                style={{
                  transition: 'transform 0.2s',
                  transform: showUI ? 'rotate(180deg)' : 'none',
                }}
              />
            </button>

            {showUI && (
              <div
                className="absolute right-0 mt-3 w-56 rounded-2xl overflow-hidden animate-dropdown"
                style={{
                  background: p.bgElevated,
                  border: `1px solid ${p.borderStrong}`,
                  boxShadow: isDark
                    ? '0 24px 60px rgba(0,0,0,0.85)'
                    : '0 24px 50px rgba(20,20,19,0.18)',
                }}
              >
                <div
                  className="px-4 py-2.5 font-mono-tech text-[10px] uppercase tracking-[0.16em]"
                  style={{ color: p.inkMuted, borderBottom: `1px solid ${p.border}` }}
                >
                  Choose UI
                </div>
                <div className="p-1.5">
                  {uiModes.map((m) => (
                    <button
                      key={m.path}
                      onClick={() => {
                        navigate(m.path);
                        setShowUI(false);
                      }}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors"
                      style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = p.bgSubtle)}
                      onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                    >
                      <span
                        className="w-7 h-7 rounded-lg flex items-center justify-center text-white shrink-0"
                        style={{ background: m.bg }}
                      >
                        {m.icon}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-semibold" style={{ color: p.ink }}>
                          {m.label}
                        </div>
                        <div className="text-[10.5px]" style={{ color: p.inkMuted }}>
                          {m.sub}
                        </div>
                      </div>
                      <ArrowUpRight size={12} style={{ color: p.inkMuted }} />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Let's chat CTA */}
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-transform hover:scale-[1.03]"
            style={{
              background: p.accent,
              color: p.accentInk,
              textDecoration: 'none',
            }}
          >
            <span>Let&apos;s chat</span>
            <ArrowUpRight size={12} />
          </a>

          {/* Mobile Drawer Trigger */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden w-8 h-8 rounded-full flex items-center justify-center"
            style={{ background: p.bgSubtle, border: 'none', color: p.ink, cursor: 'pointer' }}
            aria-label="Open menu"
          >
            {mobileOpen ? <X size={15} /> : <Menu size={15} />}
          </button>
        </div>
      </div>

      {/* ── 3. FLOATING BOTTOM MAGNETIC STUDIO DOCK (Desktop md+) ── */}
      <nav
        aria-label="Floating Studio Dock"
        className="hidden md:flex fixed bottom-5 left-1/2 -translate-x-1/2 lg:left-[calc(50%+34px)] z-[85] items-center gap-1 p-1.5 rounded-full"
        style={{
          background: isDark ? 'rgba(16, 16, 20, 0.84)' : 'rgba(255, 255, 255, 0.9)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: `1px solid ${p.borderStrong}`,
          boxShadow: isDark
            ? '0 20px 50px -12px rgba(0, 0, 0, 0.85), inset 0 1px 0 rgba(255,255,255,0.08)'
            : '0 18px 40px -12px rgba(20, 20, 19, 0.16), inset 0 1px 0 rgba(255,255,255,0.9)',
        }}
      >
        {NAV_SECTIONS.map((sec) => {
          const isActive = activeSection === sec.id;
          return (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              className="px-3.5 py-2 rounded-full text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5 flex items-center gap-1.5"
              style={{
                background: isActive ? p.accent : 'transparent',
                color: isActive ? p.accentInk : p.inkSecondary,
                textDecoration: 'none',
              }}
            >
              <span
                className="font-mono-tech text-[9.5px]"
                style={{ opacity: isActive ? 0.85 : 0.55 }}
              >
                {sec.num}
              </span>
              <span>{sec.label}</span>
            </a>
          );
        })}

        <span className="w-px h-5 mx-1" style={{ background: p.borderStrong }} />

        <button
          onClick={onOpenCommand}
          className="px-3 py-2 rounded-full font-mono-tech text-[10.5px] font-semibold flex items-center gap-1.5 transition-colors"
          style={{
            background: p.bgSubtle,
            border: `1px solid ${p.border}`,
            color: p.ink,
            cursor: 'pointer',
          }}
          title="Quick Command Palette (Ctrl+K)"
        >
          <Command size={11} style={{ color: p.accent }} />
          <span>⌘K</span>
        </button>
      </nav>

      {/* ── MOBILE FULLSCREEN DRAWER ── */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[130] lg:hidden flex flex-col justify-between p-6 pt-20 animate-modal-rise"
          style={{
            background: isDark ? 'rgba(8, 8, 10, 0.97)' : 'rgba(244, 241, 234, 0.98)',
            backdropFilter: 'blur(20px)',
          }}
        >
          <button
            onClick={() => setMobileOpen(false)}
            className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center"
            style={{ background: p.bgSubtle, border: `1px solid ${p.border}`, color: p.ink }}
            aria-label="Close menu"
          >
            <X size={18} />
          </button>

          <div className="flex flex-col divide-y" style={{ borderColor: p.border }}>
            {NAV_SECTIONS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className="py-3.5 flex items-baseline justify-between"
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
              Choose UI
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
                  <span className="w-7 h-7 rounded-lg flex items-center justify-center text-white" style={{ background: m.bg }}>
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
