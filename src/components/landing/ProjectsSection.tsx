import { useState } from 'react';
import {
  Github,
  ArrowUpRight,
  Monitor,
  Smartphone,
  Globe,
  ChevronLeft,
  ChevronRight,
  Code2,
} from 'lucide-react';
import { PROJECTS } from '../../data/portfolio';
import { useTheme } from '../../context/ThemeContext';
import { getPalette } from './themeTokens';
import { SpotlightCard } from './SpotlightCard';

export const ProjectsSection = () => {
  const { isDark } = useTheme();
  const p = getPalette(isDark);

  const [selectedIdx, setSelectedIdx] = useState(0);
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>('desktop');

  const active = PROJECTS[selectedIdx] || PROJECTS[0];

  const step = (dir: -1 | 1) => {
    setSelectedIdx((i) => (i + dir + PROJECTS.length) % PROJECTS.length);
  };

  return (
    <section
      id="projects"
      className="relative py-20 lg:py-24"
      style={{
        background: p.bg,
        borderBottom: `1px solid ${p.border}`,
      }}
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.2em] mb-2" style={{ color: p.accent }}>
              05 // Portfolio
            </div>
            <h2
              className="m-0 font-extrabold tracking-tight"
              style={{
                fontSize: 'clamp(2rem, 3.8vw, 3.2rem)',
                lineHeight: 1.05,
                letterSpacing: '-0.04em',
                color: p.ink,
              }}
            >
              My Latest{' '}
              <span className="font-editorial italic font-normal" style={{ color: p.accent }}>
                Works.
              </span>
            </h2>
          </div>

          <a
            href="https://github.com/EYRON27"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-full"
            style={{
              background: p.bgElevated,
              border: `1px solid ${p.borderStrong}`,
              color: p.accent,
              textDecoration: 'none',
            }}
          >
            <span>Explore More</span>
            <ArrowUpRight size={13} />
          </a>
        </div>

        {/* ── INTERACTIVE SPLIT STUDIO STAGE (Selector Deck + Desktop/Mobile Live Simulator) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left Vertical Interactive Stack Rail */}
          <div className="lg:col-span-4 flex flex-col gap-2">
            {PROJECTS.map((proj, idx) => {
              const isSelected = idx === selectedIdx;
              const num = String(idx + 1).padStart(2, '0');
              return (
                <button
                  key={proj.title}
                  onClick={() => setSelectedIdx(idx)}
                  className="w-full text-left px-4 py-3.5 rounded-2xl transition-all duration-200 flex items-center gap-3.5 relative overflow-hidden"
                  style={{
                    background: isSelected ? p.bgElevated : 'transparent',
                    border: `1px solid ${isSelected ? `${proj.accent}75` : p.border}`,
                    cursor: 'pointer',
                    transform: isSelected ? 'translateX(4px)' : 'none',
                  }}
                >
                  {/* Left Accent Bar */}
                  <span
                    className="w-1 self-stretch rounded-full shrink-0 transition-all"
                    style={{
                      background: proj.accent,
                      opacity: isSelected ? 1 : 0.35,
                    }}
                  />

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="font-mono-tech text-[10px] font-bold"
                        style={{ color: isSelected ? proj.accent : p.inkMuted }}
                      >
                        /{num} · {proj.role}
                      </span>
                      <span
                        className="font-mono-tech text-[9px] uppercase px-1.5 py-0.5 rounded"
                        style={{
                          background: proj.demo ? `${proj.accent}18` : p.bgSubtle,
                          color: proj.demo ? proj.accent : p.inkMuted,
                        }}
                      >
                        {proj.demo ? 'LIVE' : 'CODE'}
                      </span>
                    </div>
                    <div
                      className="text-sm sm:text-[15px] font-extrabold truncate mt-0.5"
                      style={{ color: isSelected ? p.ink : p.inkSecondary }}
                    >
                      {proj.title}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Live Multi-Viewport Device Simulator & Details */}
          <SpotlightCard
            key={active.title}
            className="lg:col-span-8 rounded-3xl flex flex-col justify-between overflow-hidden animate-kinetic-in"
            style={{
              background: p.bgElevated,
              border: `1px solid ${p.borderStrong}`,
            }}
          >
            {/* Simulator Toolbar */}
            <div
              className="relative z-10 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3"
              style={{
                borderBottom: `1px solid ${p.border}`,
                background: p.bgSubtle,
              }}
            >
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ background: active.accent, boxShadow: `0 0 10px ${active.accent}` }}
                />
                <span className="font-mono-tech text-[11px] font-semibold truncate" style={{ color: p.inkSecondary }}>
                  {active.demo
                    ? active.demo.replace(/^https?:\/\//, '').replace(/\/$/, '')
                    : active.github.replace(/^https?:\/\//, '')}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {/* Unique Desktop ↔ Mobile Live Viewport Switcher */}
                {active.demo && (
                  <div
                    className="inline-flex items-center p-1 rounded-xl gap-1"
                    style={{
                      background: p.bg,
                      border: `1px solid ${p.border}`,
                    }}
                  >
                    <button
                      onClick={() => setViewportMode('desktop')}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-mono-tech text-[10px] font-bold transition-all"
                      style={{
                        background: viewportMode === 'desktop' ? active.accent : 'transparent',
                        color: viewportMode === 'desktop' ? '#fff' : p.inkMuted,
                        border: 'none',
                        cursor: 'pointer',
                      }}
                    >
                      <Monitor size={11} />
                      <span>Desktop</span>
                    </button>
                    <button
                      onClick={() => setViewportMode('mobile')}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-mono-tech text-[10px] font-bold transition-all"
                      style={{
                        background: viewportMode === 'mobile' ? active.accent : 'transparent',
                        color: viewportMode === 'mobile' ? '#fff' : p.inkMuted,
                        border: 'none',
                        cursor: 'pointer',
                      }}
                    >
                      <Smartphone size={11} />
                      <span>Mobile</span>
                    </button>
                  </div>
                )}

                <button
                  onClick={() => step(-1)}
                  className="w-8 h-8 rounded-xl flex items-center justify-center"
                  style={{ background: p.bg, border: `1px solid ${p.border}`, color: p.ink, cursor: 'pointer' }}
                  aria-label="Previous project"
                >
                  <ChevronLeft size={14} />
                </button>
                <button
                  onClick={() => step(1)}
                  className="w-8 h-8 rounded-xl flex items-center justify-center"
                  style={{ background: p.bg, border: `1px solid ${p.border}`, color: p.ink, cursor: 'pointer' }}
                  aria-label="Next project"
                >
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>

            {/* Interactive Morphing Device Stage */}
            <div
              className="relative z-10 h-[320px] sm:h-[370px] w-full flex items-center justify-center p-4 sm:p-6 overflow-hidden"
              style={{
                background: isDark
                  ? `radial-gradient(circle at 50% 45%, ${active.accent}20 0%, #09090d 72%)`
                  : `radial-gradient(circle at 50% 45%, ${active.accent}18 0%, #efece5 72%)`,
              }}
            >
              {active.demo ? (
                <div
                  className="relative overflow-hidden transition-all duration-500 shadow-2xl"
                  style={{
                    width: viewportMode === 'mobile' ? 215 : '100%',
                    height: viewportMode === 'mobile' ? 320 : '100%',
                    borderRadius: viewportMode === 'mobile' ? 28 : 16,
                    border:
                      viewportMode === 'mobile'
                        ? `5px solid ${isDark ? '#27272a' : '#18181b'}`
                        : `1px solid ${p.borderStrong}`,
                    background: '#0d0d10',
                  }}
                >
                  {/* Loading Monogram Backdrop */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none">
                    <span className="font-editorial italic text-4xl text-white/30">
                      {active.title}
                    </span>
                  </div>

                  {/* Scaled Live Interactive Viewport */}
                  <iframe
                    src={active.demo}
                    title={`${active.title} preview`}
                    className="relative z-[1] border-0 origin-top-left"
                    style={{
                      width: viewportMode === 'mobile' ? '390px' : '200%',
                      height: viewportMode === 'mobile' ? '640px' : '200%',
                      transform: viewportMode === 'mobile' ? 'scale(0.525)' : 'scale(0.5)',
                      pointerEvents: 'none',
                    }}
                    loading="lazy"
                  />

                  {/* Open Live Pill */}
                  <a
                    href={active.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute z-[2] bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold text-white shadow-lg"
                    style={{
                      background: 'rgba(10,10,12,0.86)',
                      border: `1px solid ${active.accent}80`,
                      textDecoration: 'none',
                    }}
                  >
                    <Globe size={11} style={{ color: active.accent }} />
                    <span>Live Demo</span>
                    <ArrowUpRight size={11} />
                  </a>
                </div>
              ) : (
                /* Blueprint Architectural Card for Repo-Only Apps (LinguaLink, MySuperSystem2025) */
                <div
                  className="w-full h-full rounded-2xl p-7 flex flex-col justify-between relative overflow-hidden"
                  style={{
                    background: p.bg,
                    border: `1px solid ${active.accent}45`,
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.16em] px-2.5 py-1 rounded-md"
                      style={{ background: `${active.accent}1a`, color: active.accent }}
                    >
                      {active.role}
                    </span>
                    <Code2 size={18} style={{ color: active.accent }} />
                  </div>

                  <div>
                    <div
                      className="font-editorial italic text-5xl sm:text-6xl leading-none"
                      style={{ color: p.ink }}
                    >
                      {active.title}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {active.technologies.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 rounded-lg font-mono-tech text-xs font-semibold"
                        style={{
                          background: p.bgElevated,
                          border: `1px solid ${active.accent}45`,
                          color: p.ink,
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Exact Project Dossier Footer */}
            <div
              className="relative z-10 p-6 sm:p-7 space-y-4"
              style={{ borderTop: `1px solid ${p.border}` }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="m-0 text-xl sm:text-2xl font-extrabold tracking-tight" style={{ color: p.ink }}>
                  {active.title}
                </h3>
                <span
                  className="font-mono-tech text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full"
                  style={{
                    background: `${active.accent}18`,
                    color: active.accent,
                  }}
                >
                  {active.role}
                </span>
              </div>

              <p className="m-0 text-sm leading-[1.75]" style={{ color: p.inkSecondary }}>
                {active.description}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <div className="flex flex-wrap gap-1.5">
                  {active.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-full font-mono-tech text-[10.5px] font-semibold"
                      style={{
                        background: p.bg,
                        border: `1px solid ${p.border}`,
                        color: p.inkSecondary,
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2.5">
                  <a
                    href={active.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold"
                    style={{
                      background: p.bg,
                      border: `1px solid ${p.borderStrong}`,
                      color: p.ink,
                      textDecoration: 'none',
                    }}
                  >
                    <Github size={13} />
                    <span>Code</span>
                  </a>

                  {active.demo && (
                    <a
                      href={active.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white"
                      style={{
                        background: active.accent,
                        textDecoration: 'none',
                      }}
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight size={13} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
};
