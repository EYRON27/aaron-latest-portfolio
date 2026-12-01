import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Menu,
  X,
  Moon,
  Sun,
  ArrowUpRight,
  Monitor,
  ChevronDown,
  Play,
  Pause,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const WindowsLogo = ({ size = 12 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-13.051-1.8" />
  </svg>
);

const AppleLogo = ({ size = 12 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
  </svg>
);

export const CINEMA_ACTS = [
  { id: 'home', roman: 'I', label: 'Home' },
  { id: 'about', roman: 'II', label: 'About' },
  { id: 'experience', roman: 'III', label: 'Experience' },
  { id: 'education', roman: 'IV', label: 'Education' },
  { id: 'skills', roman: 'V', label: 'Skills' },
  { id: 'projects', roman: 'VI', label: 'Projects' },
  { id: 'contact', roman: 'VII', label: 'Contact' },
] as const;

interface CinematicNavProps {
  letterbox: boolean;
  onToggleLetterbox: () => void;
  autoPlay: boolean;
  onToggleAutoPlay: () => void;
}

const CinematicNav = ({
  letterbox,
  onToggleLetterbox,
  autoPlay,
  onToggleAutoPlay,
}: CinematicNavProps) => {
  const navigate = useNavigate();
  const { isDark, toggleTheme } = useTheme();

  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showUiDropdown, setShowUiDropdown] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [frameTick, setFrameTick] = useState(0);
  const uiDropdownRef = useRef<HTMLDivElement>(null);

  // Live 24fps film timecode feel
  useEffect(() => {
    const id = setInterval(() => {
      setFrameTick((f) => (f + 1) % 24);
    }, 1000 / 12);
    return () => clearInterval(id);
  }, []);

  // Track scroll progress & active act
  useEffect(() => {
    const onScroll = () => {
      const top = window.scrollY;
      const docH = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      setScrollProgress(Math.min(100, Math.max(0, (top / docH) * 100)));

      const mid = window.innerHeight * 0.42;
      for (let i = CINEMA_ACTS.length - 1; i >= 0; i--) {
        const el = document.getElementById(CINEMA_ACTS[i].id);
        if (el && el.getBoundingClientRect().top <= mid) {
          setActiveSection(CINEMA_ACTS[i].id);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close UI mode dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (uiDropdownRef.current && !uiDropdownRef.current.contains(e.target as Node)) {
        setShowUiDropdown(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  // Compute SMPTE timecode from scroll progress (e.g. 00:01:24:12)
  const totalSec = Math.floor((scrollProgress / 100) * 150);
  const mins = String(Math.floor(totalSec / 60)).padStart(2, '0');
  const secs = String(totalSec % 60).padStart(2, '0');
  const frames = String(frameTick).padStart(2, '0');
  const activeAct = CINEMA_ACTS.find((a) => a.id === activeSection) || CINEMA_ACTS[0];

  return (
    <>
      {/* ── TOP ANAMORPHIC LETTERBOX & DIRECTOR'S MONITOR BAR ── */}
      <header
        className="fixed top-0 left-0 right-0 z-[90] transition-all duration-500"
        style={{
          height: letterbox ? 56 : 52,
          background: isDark
            ? letterbox
              ? 'rgba(3, 3, 5, 0.96)'
              : 'rgba(6, 6, 9, 0.78)'
            : letterbox
              ? 'rgba(244, 241, 234, 0.96)'
              : 'rgba(244, 241, 234, 0.82)',
          backdropFilter: 'blur(16px)',
          borderBottom: isDark
            ? '1px solid rgba(255,255,255,0.08)'
            : '1px solid rgba(20,20,19,0.1)',
        }}
      >
        <div className="max-w-[1440px] mx-auto h-full px-4 sm:px-8 flex items-center justify-between gap-3">
          {/* Left: REC Tally + Brand + Live SMPTE Timecode */}
          <div className="flex items-center gap-3.5">
            <button
              onClick={() => scrollTo('home')}
              className="flex items-center gap-2 text-left group"
              style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}
            >
              <span className="relative flex w-2 h-2">
                <span className="absolute inset-0 rounded-full bg-red-500 animate-beacon" />
                <span className="relative w-2 h-2 rounded-full bg-red-500" />
              </span>
              <span className="text-base font-black tracking-tight text-neutral-900 dark:text-[#f5f2eb]">
                Aarvieve<span className="text-amber-500">.</span>
              </span>
            </button>

            <span className="hidden xl:inline-block w-px h-3.5 bg-neutral-300 dark:bg-white/15" />

            <div className="hidden xl:flex items-center gap-2 font-mono-tech text-[10.5px] tracking-[0.14em] text-neutral-500 dark:text-neutral-400">
              <span className="text-amber-500 font-semibold">ACT {activeAct.roman}</span>
              <span>·</span>
              <span>00:{mins}:{secs}:{frames}</span>
              <span className="text-[9px] px-1.5 py-0.5 rounded border border-neutral-300 dark:border-white/15">
                24FPS
              </span>
            </div>
          </div>

          {/* Center: Film Act Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Cinema Acts">
            {CINEMA_ACTS.map((act) => {
              const isActive = activeSection === act.id;
              return (
                <button
                  key={act.id}
                  onClick={() => scrollTo(act.id)}
                  className="relative px-3 py-1.5 text-[11.5px] font-semibold tracking-wider uppercase transition-colors"
                  style={{
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    color: isActive
                      ? '#f59e0b'
                      : isDark
                        ? 'rgba(245,242,235,0.58)'
                        : 'rgba(20,20,19,0.58)',
                  }}
                >
                  <span className="font-mono-tech text-[9px] mr-1 opacity-60">{act.roman}</span>
                  {act.label}
                  {isActive && (
                    <span
                      className="absolute bottom-0 left-2 right-2 h-[1.5px]"
                      style={{
                        background: 'linear-gradient(90deg, transparent, #f59e0b, transparent)',
                        boxShadow: '0 0 12px rgba(245,158,11,0.9)',
                      }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right: Cinema Controls + UI Mode + CV */}
          <div className="flex items-center gap-2">
            {/* Auto-Play Reel Toggle */}
            <button
              onClick={onToggleAutoPlay}
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono-tech text-[10px] font-bold uppercase tracking-wider transition-all"
              style={{
                background: autoPlay ? 'rgba(245,158,11,0.2)' : 'transparent',
                border: `1px solid ${autoPlay ? 'rgba(245,158,11,0.65)' : isDark ? 'rgba(255,255,255,0.14)' : 'rgba(20,20,19,0.16)'}`,
                color: autoPlay ? '#f59e0b' : isDark ? '#d4d4d8' : '#3f3f46',
                cursor: 'pointer',
              }}
              title={autoPlay ? 'Pause Showreel Auto-Scroll' : 'Auto-Play Cinematic Showreel'}
            >
              {autoPlay ? <Pause size={10} /> : <Play size={10} />}
              <span>{autoPlay ? 'Playing' : 'Reel'}</span>
            </button>

            {/* 2.39:1 Letterbox Aspect Toggle */}
            <button
              onClick={onToggleLetterbox}
              className="hidden md:inline-flex items-center gap-1 px-2 py-1 rounded-full font-mono-tech text-[10px] font-semibold transition-all"
              style={{
                background: letterbox ? 'rgba(245,158,11,0.14)' : 'transparent',
                border: `1px solid ${letterbox ? 'rgba(245,158,11,0.4)' : isDark ? 'rgba(255,255,255,0.14)' : 'rgba(20,20,19,0.16)'}`,
                color: letterbox ? '#f59e0b' : isDark ? '#a1a1aa' : '#52525b',
                cursor: 'pointer',
              }}
              title="Toggle 2.39:1 Anamorphic Letterbox Bars"
            >
              {letterbox ? <Minimize2 size={10} /> : <Maximize2 size={10} />}
              <span>2.39:1</span>
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="w-8 h-8 rounded-full flex items-center justify-center border border-neutral-300 dark:border-white/15 text-neutral-600 dark:text-amber-400 hover:border-amber-500/60 transition-colors"
              aria-label="Toggle dark mode"
              title="Switch Theme"
            >
              {isDark ? <Sun size={13} /> : <Moon size={13} />}
            </button>

            {/* UI Mode Dropdown */}
            <div className="relative hidden md:block" ref={uiDropdownRef}>
              <button
                onClick={() => setShowUiDropdown((v) => !v)}
                className="flex items-center gap-1.5 text-[11px] font-semibold px-3 py-1.5 rounded-full border transition-all"
                style={{
                  borderColor: showUiDropdown ? 'rgba(245,158,11,0.6)' : isDark ? 'rgba(255,255,255,0.15)' : 'rgba(20,20,19,0.18)',
                  color: showUiDropdown ? '#f59e0b' : isDark ? '#e4e4e7' : '#27272a',
                  background: showUiDropdown ? 'rgba(245,158,11,0.08)' : 'transparent',
                  cursor: 'pointer',
                }}
              >
                <Monitor size={12} className="text-amber-500" />
                <span>UI Mode</span>
                <ChevronDown size={11} className={`transition-transform ${showUiDropdown ? 'rotate-180' : ''}`} />
              </button>

              {showUiDropdown && (
                <div className="absolute top-full mt-2.5 right-0 w-52 rounded-2xl overflow-hidden shadow-2xl border border-neutral-200 dark:border-white/15 bg-white/95 dark:bg-[#0d0d11]/95 backdrop-blur-xl animate-dropdown">
                  <div className="px-3.5 py-2 border-b border-neutral-200 dark:border-white/10">
                    <p className="font-mono-tech text-[9.5px] font-bold text-neutral-400 uppercase tracking-[0.18em]">
                      Choose UI Mode
                    </p>
                  </div>
                  <button
                    onClick={() => { navigate('/macos'); setShowUiDropdown(false); }}
                    className="w-full flex items-center gap-3 px-3.5 py-2.5 text-xs font-semibold text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-white/5 transition-colors"
                  >
                    <span className="w-7 h-7 rounded-lg bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 flex items-center justify-center shrink-0">
                      <AppleLogo size={13} />
                    </span>
                    <div className="text-left">
                      <div>macOS Mode</div>
                      <div className="text-[10px] text-neutral-400 font-normal">Mac-style UI</div>
                    </div>
                  </button>
                  <button
                    onClick={() => { navigate('/windows'); setShowUiDropdown(false); }}
                    className="w-full flex items-center gap-3 px-3.5 py-2.5 text-xs font-semibold text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-white/5 transition-colors border-b border-neutral-200 dark:border-white/10"
                  >
                    <span className="w-7 h-7 rounded-lg bg-[#0078d4] text-white flex items-center justify-center shrink-0">
                      <WindowsLogo size={13} />
                    </span>
                    <div className="text-left">
                      <div>Windows Mode</div>
                      <div className="text-[10px] text-neutral-400 font-normal">Win 11-style UI</div>
                    </div>
                  </button>
                  <button
                    onClick={() => { navigate('/'); setShowUiDropdown(false); }}
                    className="w-full flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs font-bold text-amber-500 hover:bg-amber-500/10 transition-colors"
                  >
                    Exit Mode
                  </button>
                </div>
              )}
            </div>

            {/* CV Link */}
            <a
              href="/CAÑADA CV (3).pdf"
              download="CAÑADA_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1 text-[11px] font-bold px-3.5 py-1.5 rounded-full bg-amber-500 text-neutral-950 hover:bg-amber-400 transition-colors"
            >
              <span>CV</span>
              <ArrowUpRight size={12} />
            </a>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden w-8 h-8 rounded-full flex items-center justify-center border border-neutral-300 dark:border-white/15 text-neutral-800 dark:text-neutral-200"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X size={15} /> : <Menu size={15} />}
            </button>
          </div>
        </div>
      </header>

      {/* ── BOTTOM 35MM FILMSTRIP TIMELINE SCRUBBER BAR ── */}
      <div
        className="fixed bottom-0 left-0 right-0 z-[85] transition-all duration-500"
        style={{
          height: letterbox ? 40 : 30,
          background: isDark
            ? letterbox
              ? 'rgba(3, 3, 5, 0.96)'
              : 'rgba(6, 6, 9, 0.72)'
            : letterbox
              ? 'rgba(244, 241, 234, 0.96)'
              : 'rgba(244, 241, 234, 0.8)',
          backdropFilter: 'blur(14px)',
          borderTop: isDark
            ? '1px solid rgba(255,255,255,0.08)'
            : '1px solid rgba(20,20,19,0.1)',
        }}
      >
        {/* Anamorphic Golden Scrubber Fill */}
        <div
          className="absolute top-0 left-0 h-[1.5px] pointer-events-none transition-all duration-150"
          style={{
            width: `${scrollProgress}%`,
            background: 'linear-gradient(90deg, #d97706, #f59e0b, #fde68a)',
            boxShadow: '0 0 12px rgba(245,158,11,0.85)',
          }}
        />

        <div className="max-w-[1440px] mx-auto h-full px-4 sm:px-8 flex items-center justify-between gap-4 font-mono-tech text-[10px] text-neutral-500 dark:text-neutral-400">
          <div className="flex items-center gap-2 uppercase tracking-[0.16em]">
            <span className="text-amber-500 font-bold">SCENE {activeAct.roman} / VII</span>
            <span className="hidden sm:inline opacity-60">— {activeAct.label}</span>
          </div>

          {/* Interactive Clickable Chapter Sprocket Dots */}
          <div className="hidden md:flex items-center gap-3">
            {CINEMA_ACTS.map((act) => {
              const isActive = activeSection === act.id;
              return (
                <button
                  key={act.id}
                  onClick={() => scrollTo(act.id)}
                  className="group flex items-center gap-1.5 py-1 transition-all"
                  style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}
                  title={`Jump to Act ${act.roman}: ${act.label}`}
                >
                  <span
                    className="block rounded-full transition-all duration-300"
                    style={{
                      width: isActive ? 20 : 5,
                      height: 4,
                      background: isActive ? '#f59e0b' : isDark ? 'rgba(255,255,255,0.22)' : 'rgba(20,20,19,0.22)',
                      boxShadow: isActive ? '0 0 10px rgba(245,158,11,0.8)' : 'none',
                    }}
                  />
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 uppercase tracking-[0.14em]">
            <span>{Math.round(scrollProgress)}%</span>
            <span className="hidden sm:inline opacity-50">· 70MM ANAMORPHIC</span>
          </div>
        </div>
      </div>

      {/* ── MOBILE FULLSCREEN CINEMA MENU ── */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[120] lg:hidden bg-[#060609]/97 dark:bg-[#060609]/97 text-white backdrop-blur-xl flex flex-col justify-between p-6 pt-20 animate-modal-rise">
          <button
            onClick={() => setMobileOpen(false)}
            className="absolute top-3.5 right-4 w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white"
            aria-label="Close menu"
          >
            <X size={16} />
          </button>

          <div className="divide-y divide-white/10">
            {CINEMA_ACTS.map((act) => (
              <button
                key={act.id}
                onClick={() => scrollTo(act.id)}
                className="w-full py-3.5 flex items-baseline justify-between text-left"
              >
                <span className="font-editorial italic text-3xl text-[#f5f2eb]">{act.label}</span>
                <span className="font-mono-tech text-xs text-amber-500">ACT {act.roman}</span>
              </button>
            ))}
          </div>

          <div className="space-y-3 pt-4 border-t border-white/10">
            <div className="grid grid-cols-3 gap-2">
              <button onClick={() => navigate('/macos')} className="py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-semibold">
                macOS
              </button>
              <button onClick={() => navigate('/windows')} className="py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-semibold">
                Windows
              </button>
              <button onClick={() => navigate('/')} className="py-2.5 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-400 text-xs font-bold">
                Exit Mode
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CinematicNav;
