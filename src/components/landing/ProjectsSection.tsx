import { useState, useMemo } from 'react';
import {
  Github,
  ArrowUpRight,
  Globe,
  Layers,
  ChevronLeft,
  ChevronRight,
  Code2,
  Eye,
  Cpu,
} from 'lucide-react';
import { PROJECTS } from '../../data/portfolio';
import { useTheme } from '../../context/ThemeContext';
import { getPalette } from './themeTokens';

type ProjectFilter = 'All' | 'Full-Stack' | 'Front-End' | 'Mobile & Clean Arch';

const PROJECT_HIGHLIGHTS: Record<string, { year: string; summary: string; architecture: string[] }> = {
  'Schatzies Events': {
    year: '2025',
    summary: 'Client production booking & brand showcase engineered for high conversion and visual trust.',
    architecture: ['Responsive Editorial Grid', 'Performance-First Vite Build', 'TypeScript UI System'],
  },
  SyncStudy: {
    year: '2025',
    summary: 'Collaborative study OS uniting Kanban planning, AI study assistant, budgeting & live WebRTC/Socket rooms.',
    architecture: ['Real-Time Socket.IO Engine', 'Prisma ORM + Node Backend', 'Integrated AI Study Copilot'],
  },
  'Algorithm Portfolio': {
    year: '2025',
    summary: 'Interactive visual playground translating computer science algorithms into a macOS-styled desktop interface.',
    architecture: ['Visual Algorithm Step-Through', 'Desktop Window Manager UI', 'Dynamic Theme Engine'],
  },
  LinguaLink: {
    year: '2025',
    summary: 'Smart cross-platform translation companion with live camera OCR and algorithmic vocabulary challenges.',
    architecture: ['Flutter + Firebase Real-Time Sync', 'Live Camera OCR Pipeline', 'Trie & Levenshtein Engine'],
  },
  AarvieveLifeSync: {
    year: '2025',
    summary: 'Solo-engineered personal productivity suite combining tasks, expense ledgers, and encrypted credentials.',
    architecture: ['React + TypeScript SPA', 'Express REST API + Firebase', 'Unified Personal Dashboard'],
  },
  MySuperSystem2025: {
    year: '2025',
    summary: 'Enterprise-patterned MVC productivity platform built on strict separation of concerns and SQL Server.',
    architecture: ['ASP.NET Core MVC (C#)', 'Clean Architecture Layers', 'Entity Framework Core + MSSQL'],
  },
  'RL Phil Construction': {
    year: '2024',
    summary: 'Clarity-driven corporate web presence tailored for structural trust and effortless service discovery.',
    architecture: ['Semantic React Components', 'Tailwind Responsive System', 'Fast Static Delivery'],
  },
};

export const ProjectsSection = () => {
  const { isDark } = useTheme();
  const p = getPalette(isDark);

  const [filter, setFilter] = useState<ProjectFilter>('All');
  const [selectedTitle, setSelectedTitle] = useState<string>(PROJECTS[0].title);
  const [showLiveIframe, setShowLiveIframe] = useState<boolean>(true);

  const filteredProjects = useMemo(() => {
    if (filter === 'All') return PROJECTS;
    if (filter === 'Full-Stack') {
      return PROJECTS.filter((proj) => proj.role.toLowerCase().includes('full'));
    }
    if (filter === 'Front-End') {
      return PROJECTS.filter(
        (proj) =>
          proj.role.toLowerCase().includes('front') && !proj.technologies.includes('Flutter')
      );
    }
    return PROJECTS.filter(
      (proj) => proj.technologies.includes('Flutter') || proj.technologies.includes('C#')
    );
  }, [filter]);

  const activeIdx = Math.max(
    0,
    filteredProjects.findIndex((proj) => proj.title === selectedTitle)
  );
  const activeProject = filteredProjects[activeIdx] || filteredProjects[0];
  const meta = PROJECT_HIGHLIGHTS[activeProject.title] || {
    year: '2025',
    summary: activeProject.description,
    architecture: activeProject.technologies,
  };

  const stepProject = (dir: -1 | 1) => {
    const nextIdx = (activeIdx + dir + filteredProjects.length) % filteredProjects.length;
    setSelectedTitle(filteredProjects[nextIdx].title);
  };

  const filters: ProjectFilter[] = ['All', 'Full-Stack', 'Front-End', 'Mobile & Clean Arch'];

  return (
    <section
      id="projects"
      className="relative py-20 lg:py-28"
      style={{
        background: p.bgElevated,
        borderBottom: `1px solid ${p.border}`,
      }}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header + Filter Bar */}
        <div
          className="flex flex-wrap items-end justify-between gap-6 pb-8 mb-12"
          style={{ borderBottom: `1px solid ${p.border}` }}
        >
          <div>
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] mb-2" style={{ color: p.accent }}>
              05 / Selected Archive
            </div>
            <h2
              className="m-0 font-extrabold tracking-tight"
              style={{
                fontSize: 'clamp(2rem, 3.8vw, 3.3rem)',
                lineHeight: 1.05,
                letterSpacing: '-0.04em',
                color: p.ink,
              }}
            >
              Engineered{' '}
              <span className="font-editorial italic font-normal" style={{ color: p.accent }}>
                works &amp; products.
              </span>
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {filters.map((f) => {
              const active = filter === f;
              return (
                <button
                  key={f}
                  onClick={() => {
                    setFilter(f);
                    const nextList =
                      f === 'All'
                        ? PROJECTS
                        : f === 'Full-Stack'
                          ? PROJECTS.filter((x) => x.role.toLowerCase().includes('full'))
                          : f === 'Front-End'
                            ? PROJECTS.filter(
                                (x) =>
                                  x.role.toLowerCase().includes('front') &&
                                  !x.technologies.includes('Flutter')
                              )
                            : PROJECTS.filter(
                                (x) =>
                                  x.technologies.includes('Flutter') || x.technologies.includes('C#')
                              );
                    if (nextList[0]) setSelectedTitle(nextList[0].title);
                  }}
                  className="px-3.5 py-2 rounded-xl text-xs font-semibold transition-all duration-200"
                  style={{
                    background: active ? p.ink : p.bg,
                    color: active ? p.bg : p.inkSecondary,
                    border: `1px solid ${active ? p.ink : p.border}`,
                    cursor: 'pointer',
                  }}
                >
                  {f}
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Spotlight Showcase Stage ──────────────────────────────────────── */}
        <div
          key={activeProject.title}
          className="rounded-3xl overflow-hidden mb-10 animate-kinetic-in"
          style={{
            background: p.bg,
            border: `1px solid ${p.borderStrong}`,
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Interactive Preview Frame */}
            <div
              className="lg:col-span-7 flex flex-col border-b lg:border-b-0 lg:border-r"
              style={{ borderColor: p.border }}
            >
              {/* Architectural Frame Chrome */}
              <div
                className="px-4 py-3 flex items-center justify-between gap-3"
                style={{
                  borderBottom: `1px solid ${p.border}`,
                  background: p.bgSubtle,
                }}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ background: activeProject.accent }}
                  />
                  <span
                    className="font-mono-tech text-[11px] truncate"
                    style={{ color: p.inkSecondary }}
                  >
                    {activeProject.demo
                      ? activeProject.demo.replace(/^https?:\/\//, '').replace(/\/$/, '')
                      : `github.com/${activeProject.github.split('github.com/')[1] || ''}`}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {activeProject.demo && (
                    <button
                      onClick={() => setShowLiveIframe((v) => !v)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-mono-tech text-[10px] uppercase tracking-wider"
                      style={{
                        background: p.bgElevated,
                        border: `1px solid ${p.border}`,
                        color: p.inkSecondary,
                        cursor: 'pointer',
                      }}
                    >
                      {showLiveIframe ? <Layers size={10} /> : <Eye size={10} />}
                      <span>{showLiveIframe ? 'Specs' : 'Live View'}</span>
                    </button>
                  )}

                  <button
                    onClick={() => stepProject(-1)}
                    className="w-7 h-7 rounded-md flex items-center justify-center"
                    style={{
                      background: p.bgElevated,
                      border: `1px solid ${p.border}`,
                      color: p.ink,
                      cursor: 'pointer',
                    }}
                    aria-label="Previous project"
                  >
                    <ChevronLeft size={13} />
                  </button>
                  <button
                    onClick={() => stepProject(1)}
                    className="w-7 h-7 rounded-md flex items-center justify-center"
                    style={{
                      background: p.bgElevated,
                      border: `1px solid ${p.border}`,
                      color: p.ink,
                      cursor: 'pointer',
                    }}
                    aria-label="Next project"
                  >
                    <ChevronRight size={13} />
                  </button>
                </div>
              </div>

              {/* Viewport Canvas */}
              <div
                className="relative h-[300px] sm:h-[380px] w-full overflow-hidden"
                style={{
                  background: isDark
                    ? `radial-gradient(circle at 75% 25%, ${activeProject.accent}1f 0%, #0d0d10 65%)`
                    : `radial-gradient(circle at 75% 25%, ${activeProject.accent}18 0%, #f4f1ea 65%)`,
                }}
              >
                {activeProject.demo && showLiveIframe ? (
                  <>
                    {/* Graceful backdrop behind iframe while loading */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center pointer-events-none select-none">
                      <span
                        className="font-editorial italic text-4xl sm:text-5xl opacity-35"
                        style={{ color: p.ink }}
                      >
                        {activeProject.title}
                      </span>
                      <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] mt-2 opacity-50" style={{ color: p.inkMuted }}>
                        Loading live preview…
                      </span>
                    </div>
                    <iframe
                      src={activeProject.demo}
                      title={`${activeProject.title} live preview`}
                      className="relative z-[1] w-[200%] h-[200%] border-0 origin-top-left pointer-events-none"
                      style={{ transform: 'scale(0.5)' }}
                      loading="lazy"
                    />
                    {/* Subtle Interactive Launch Overlay */}
                    <div
                      className="absolute z-[2] inset-x-0 bottom-0 p-4 flex items-center justify-between"
                      style={{
                        background:
                          'linear-gradient(to top, rgba(10,10,12,0.88) 0%, rgba(10,10,12,0.35) 60%, transparent 100%)',
                      }}
                    >
                      <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-white/80">
                        Live Production Preview
                      </span>
                      <a
                        href={activeProject.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-neutral-950"
                        style={{ background: p.accent, textDecoration: 'none' }}
                      >
                        <Globe size={12} />
                        <span>Open Live Site</span>
                        <ArrowUpRight size={12} />
                      </a>
                    </div>
                  </>
                ) : (
                  /* Bespoke Architectural Spec Canvas (for Mobile/Backend or Specs toggle) */
                  <div
                    className="h-full w-full p-7 sm:p-10 flex flex-col justify-between relative overflow-hidden"
                    style={{
                      background: isDark
                        ? `radial-gradient(circle at 80% 20%, ${activeProject.accent}22 0%, #0d0d10 62%)`
                        : `radial-gradient(circle at 80% 20%, ${activeProject.accent}1a 0%, #f4f1ea 65%)`,
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className="font-mono-tech text-[10px] uppercase tracking-[0.18em] px-2.5 py-1 rounded-md"
                        style={{
                          background: p.bgElevated,
                          border: `1px solid ${p.border}`,
                          color: p.inkMuted,
                        }}
                      >
                        Architecture Blueprint · {meta.year}
                      </span>
                      <Cpu size={16} style={{ color: activeProject.accent }} />
                    </div>

                    <div>
                      <div
                        className="font-editorial italic text-5xl sm:text-6xl leading-none mb-3"
                        style={{ color: p.ink }}
                      >
                        {activeProject.title}
                      </div>
                      <p className="m-0 text-sm max-w-md leading-relaxed" style={{ color: p.inkSecondary }}>
                        {meta.summary}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {meta.architecture.map((arch, i) => (
                        <div
                          key={arch}
                          className="p-3 rounded-xl"
                          style={{
                            background: p.bgElevated,
                            border: `1px solid ${p.border}`,
                          }}
                        >
                          <div className="font-mono-tech text-[10px] mb-1" style={{ color: activeProject.accent }}>
                            LAYER 0{i + 1}
                          </div>
                          <div className="text-xs font-semibold" style={{ color: p.ink }}>
                            {arch}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Project Dossier */}
            <div className="lg:col-span-5 p-7 sm:p-9 flex flex-col justify-between gap-6">
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-[11px] font-semibold" style={{ color: p.accent }}>
                    CASE {String(activeIdx + 1).padStart(2, '0')} / {String(filteredProjects.length).padStart(2, '0')}
                  </span>
                  <span
                    className="font-mono-tech text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 rounded-full"
                    style={{
                      background: p.accentSoft,
                      border: `1px solid ${p.accentBorder}`,
                      color: p.accent,
                    }}
                  >
                    {activeProject.role}
                  </span>
                </div>

                <div>
                  <h3
                    className="m-0 text-2xl sm:text-3xl font-extrabold tracking-tight mb-3"
                    style={{ color: p.ink, letterSpacing: '-0.03em' }}
                  >
                    {activeProject.title}
                  </h3>
                  <p className="m-0 text-sm sm:text-[15px] leading-[1.78]" style={{ color: p.inkSecondary }}>
                    {activeProject.description}
                  </p>
                </div>

                {/* Architecture Highlights */}
                <div className="space-y-2 pt-2">
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em]" style={{ color: p.inkMuted }}>
                    Engineering Highlights
                  </div>
                  <div className="space-y-1.5">
                    {meta.architecture.map((line) => (
                      <div key={line} className="flex items-center gap-2 text-xs font-medium" style={{ color: p.ink }}>
                        <span className="w-1.5 h-1.5 rounded-full" style={{ background: activeProject.accent }} />
                        <span>{line}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {activeProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg font-mono-tech text-[11px]"
                      style={{
                        background: p.bgElevated,
                        border: `1px solid ${p.border}`,
                        color: p.inkSecondary,
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-5" style={{ borderTop: `1px solid ${p.border}` }}>
                {activeProject.demo && (
                  <a
                    href={activeProject.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-bold transition-transform duration-200 hover:-translate-y-0.5"
                    style={{
                      background: p.accent,
                      color: p.accentInk,
                      textDecoration: 'none',
                    }}
                  >
                    <span>Launch Live Demo</span>
                    <ArrowUpRight size={14} />
                  </a>
                )}

                <a
                  href={activeProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5"
                  style={{
                    background: p.bgElevated,
                    border: `1px solid ${p.borderStrong}`,
                    color: p.ink,
                    textDecoration: 'none',
                  }}
                >
                  <Github size={14} />
                  <span>Inspect Source</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ── Interactive Editorial Project Index Table ─────────────────────── */}
        <div
          className="rounded-3xl overflow-hidden"
          style={{
            background: p.bg,
            border: `1px solid ${p.border}`,
          }}
        >
          <div
            className="px-6 py-3.5 hidden md:grid md:grid-cols-[70px_1.5fr_1fr_1.4fr_150px] gap-4 font-mono-tech text-[10px] uppercase tracking-[0.16em]"
            style={{
              borderBottom: `1px solid ${p.border}`,
              color: p.inkMuted,
              background: p.bgSubtle,
            }}
          >
            <span>No.</span>
            <span>Project</span>
            <span>Role</span>
            <span>Stack</span>
            <span className="text-right">Links</span>
          </div>

          <div className="divide-y" style={{ borderColor: p.border }}>
            {filteredProjects.map((proj, idx) => {
              const isSelected = proj.title === activeProject.title;
              return (
                <div
                  key={proj.title}
                  onClick={() => setSelectedTitle(proj.title)}
                  className="px-5 sm:px-6 py-4 grid grid-cols-1 md:grid-cols-[70px_1.5fr_1fr_1.4fr_150px] gap-3 md:gap-4 items-center transition-colors duration-200 cursor-pointer"
                  style={{
                    borderColor: p.border,
                    background: isSelected ? p.accentSoft : 'transparent',
                  }}
                >
                  <div className="flex items-center gap-2 font-mono-tech text-xs">
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{
                        background: isSelected ? p.accent : proj.accent,
                        opacity: isSelected ? 1 : 0.5,
                      }}
                    />
                    <span style={{ color: isSelected ? p.accent : p.inkMuted }}>
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="min-w-0">
                    <div className="text-sm sm:text-[15px] font-bold truncate" style={{ color: p.ink }}>
                      {proj.title}
                    </div>
                    <div className="text-xs truncate md:hidden mt-0.5" style={{ color: p.inkMuted }}>
                      {proj.role} · {proj.technologies.slice(0, 3).join(', ')}
                    </div>
                  </div>

                  <div className="hidden md:block text-xs font-medium" style={{ color: p.inkSecondary }}>
                    {proj.role}
                  </div>

                  <div className="hidden md:flex flex-wrap gap-1.5">
                    {proj.technologies.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded font-mono-tech text-[10px]"
                        style={{
                          background: p.bgElevated,
                          border: `1px solid ${p.border}`,
                          color: p.inkMuted,
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div
                    className="flex items-center md:justify-end gap-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold"
                      style={{
                        background: p.bgElevated,
                        border: `1px solid ${p.border}`,
                        color: p.inkSecondary,
                        textDecoration: 'none',
                      }}
                    >
                      <Code2 size={12} />
                      <span>Code</span>
                    </a>
                    {proj.demo && (
                      <a
                        href={proj.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold"
                        style={{
                          background: p.accentSoft,
                          border: `1px solid ${p.accentBorder}`,
                          color: p.accent,
                          textDecoration: 'none',
                        }}
                      >
                        <span>Live</span>
                        <ArrowUpRight size={11} />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
