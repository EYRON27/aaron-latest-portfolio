import { useState, useEffect, useMemo } from 'react';
import {
  GraduationCap,
  Calendar,
  X,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  List,
  Maximize2,
  CheckCircle2,
} from 'lucide-react';
import { EDUCATION, CERTIFICATIONS } from '../../data/portfolio';
import { useTheme } from '../../context/ThemeContext';
import { getPalette } from './themeTokens';
import { SpotlightCard } from './SpotlightCard';

type CertFilter = 'All' | 'Google' | 'Microsoft' | 'Participation';

export const EducationSection = () => {
  const { isDark } = useTheme();
  const p = getPalette(isDark);

  const [filter, setFilter] = useState<CertFilter>('All');
  const [viewMode, setViewMode] = useState<'gallery' | 'index'>('gallery');
  const [activeLightboxIdx, setActiveLightboxIdx] = useState<number | null>(null);
  const [hoveredCert, setHoveredCert] = useState<{ image: string; name: string } | null>(null);
  const [hoverPos, setHoverPos] = useState({ x: 0, y: 0 });

  const filteredCerts = useMemo(() => {
    if (filter === 'All') return CERTIFICATIONS;
    if (filter === 'Google') return CERTIFICATIONS.filter((c) => c.issuer === 'Google');
    if (filter === 'Microsoft') return CERTIFICATIONS.filter((c) => c.issuer === 'Microsoft');
    return CERTIFICATIONS.filter((c) => c.category === 'Participation');
  }, [filter]);

  useEffect(() => {
    if (activeLightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveLightboxIdx(null);
      else if (e.key === 'ArrowRight') {
        setActiveLightboxIdx((idx) => (idx === null ? null : (idx + 1) % CERTIFICATIONS.length));
      } else if (e.key === 'ArrowLeft') {
        setActiveLightboxIdx((idx) =>
          idx === null ? null : (idx - 1 + CERTIFICATIONS.length) % CERTIFICATIONS.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeLightboxIdx]);

  const openCertByName = (name: string) => {
    const idx = CERTIFICATIONS.findIndex((c) => c.name === name);
    if (idx !== -1) setActiveLightboxIdx(idx);
  };

  const counts = {
    All: CERTIFICATIONS.length,
    Google: CERTIFICATIONS.filter((c) => c.issuer === 'Google').length,
    Microsoft: CERTIFICATIONS.filter((c) => c.issuer === 'Microsoft').length,
    Participation: CERTIFICATIONS.filter((c) => c.category === 'Participation').length,
  };

  const activeCert = activeLightboxIdx !== null ? CERTIFICATIONS[activeLightboxIdx] : null;

  return (
    <section
      id="education"
      className="relative py-20 lg:py-24"
      style={{
        background: p.bg,
        borderBottom: `1px solid ${p.border}`,
      }}
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.2em] mb-2" style={{ color: p.accent }}>
              06 // Learning Journey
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
              Education &amp;{' '}
              <span className="font-editorial italic font-normal" style={{ color: p.accent }}>
                Certs.
              </span>
            </h2>
          </div>
          <span className="font-mono-tech text-[11px]" style={{ color: p.inkMuted }}>
            {EDUCATION.length} Academic · {CERTIFICATIONS.length} Certifications
          </span>
        </div>

        {/* ── PART 1: ACADEMIC BACKGROUND SPINE ── */}
        <div className="space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full" style={{ background: p.accent }} />
            <h3 className="m-0 text-base font-extrabold tracking-tight" style={{ color: p.ink }}>
              Academic Background
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {EDUCATION.map((edu, i) => (
              <SpotlightCard
                key={edu.institution}
                className="rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-5"
                style={{
                  background: p.bgElevated,
                  border: `1px solid ${p.borderStrong}`,
                }}
              >
                <div className="relative z-10 space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono-tech text-[11px] font-bold"
                      style={{
                        background: p.accentSoft,
                        color: p.accent,
                        border: `1px solid ${p.accentBorder}`,
                      }}
                    >
                      <Calendar size={11} />
                      {edu.period}
                    </span>
                    <span className="font-mono-tech text-[10px]" style={{ color: p.inkMuted }}>
                      /0{i + 1}
                    </span>
                  </div>

                  <div>
                    <div className="text-xl font-extrabold leading-snug" style={{ color: p.ink }}>
                      {edu.degree}
                    </div>
                    <div className="inline-flex items-center gap-1.5 text-sm font-semibold mt-1" style={{ color: p.inkSecondary }}>
                      <GraduationCap size={15} style={{ color: p.accent }} />
                      {edu.institution}
                    </div>
                  </div>

                  <p className="m-0 text-sm leading-relaxed" style={{ color: p.inkSecondary }}>
                    {edu.description}
                  </p>
                </div>

                {edu.highlights && edu.highlights.length > 0 && (
                  <div className="relative z-10 pt-4 space-y-1.5" style={{ borderTop: `1px solid ${p.border}` }}>
                    {edu.highlights.map((hl) => (
                      <div key={hl} className="flex items-start gap-2 text-xs" style={{ color: p.inkMuted }}>
                        <CheckCircle2 size={12} className="mt-0.5 shrink-0" style={{ color: p.accent }} />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                )}
              </SpotlightCard>
            ))}
          </div>
        </div>

        {/* ── PART 2: VISUAL CERTIFICATE GALLERY WALL ↔ COMPACT INDEX ── */}
        <div className="space-y-5">
          {/* Controls Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#8b5cf6' }} />
              <h3 className="m-0 text-base font-extrabold tracking-tight" style={{ color: p.ink }}>
                Certifications
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Filter Tabs */}
              {(['All', 'Google', 'Microsoft', 'Participation'] as CertFilter[]).map((tab) => {
                const active = filter === tab;
                return (
                  <button
                    key={tab}
                    onClick={() => setFilter(tab)}
                    className="px-3 py-1.5 rounded-full text-xs font-semibold transition-all"
                    style={{
                      background: active ? p.ink : p.bgElevated,
                      color: active ? p.bg : p.inkSecondary,
                      border: `1px solid ${active ? p.ink : p.border}`,
                      cursor: 'pointer',
                    }}
                  >
                    {tab}{' '}
                    <span className="font-mono-tech text-[10px] opacity-70">{counts[tab]}</span>
                  </button>
                );
              })}

              {/* View Mode Switcher: Visual Gallery Wall vs Compact Index */}
              <div
                className="inline-flex items-center p-1 rounded-full gap-0.5 ml-1"
                style={{ background: p.bgElevated, border: `1px solid ${p.border}` }}
              >
                <button
                  onClick={() => setViewMode('gallery')}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold"
                  style={{
                    background: viewMode === 'gallery' ? p.accent : 'transparent',
                    color: viewMode === 'gallery' ? p.accentInk : p.inkMuted,
                    border: 'none',
                    cursor: 'pointer',
                  }}
                  title="Visual Certificate Gallery"
                >
                  <LayoutGrid size={12} />
                  <span className="hidden sm:inline">Wall</span>
                </button>
                <button
                  onClick={() => setViewMode('index')}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold"
                  style={{
                    background: viewMode === 'index' ? p.accent : 'transparent',
                    color: viewMode === 'index' ? p.accentInk : p.inkMuted,
                    border: 'none',
                    cursor: 'pointer',
                  }}
                  title="Compact List Index"
                >
                  <List size={12} />
                  <span className="hidden sm:inline">Index</span>
                </button>
              </div>
            </div>
          </div>

          {/* MODE A: Visual Certificate Gallery Wall (Real Certificate Thumbnails!) */}
          {viewMode === 'gallery' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredCerts.map((cert) => (
                <button
                  key={cert.name}
                  onClick={() => openCertByName(cert.name)}
                  className="group text-left rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 flex flex-col"
                  style={{
                    background: p.bgElevated,
                    border: `1px solid ${p.border}`,
                    cursor: 'pointer',
                  }}
                >
                  {/* Visual Certificate Thumbnail */}
                  <div className="relative h-36 w-full overflow-hidden" style={{ background: p.bgSurface }}>
                    <img
                      src={cert.image}
                      alt={cert.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-2.5 right-2.5 w-7 h-7 rounded-lg flex items-center justify-center bg-black/70 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 size={12} />
                    </span>
                  </div>

                  {/* Certificate Details */}
                  <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="font-mono-tech text-[10px] font-bold uppercase tracking-wider" style={{ color: '#8b5cf6' }}>
                          {cert.issuer}
                        </span>
                        <span className="font-mono-tech text-[10px]" style={{ color: p.inkMuted }}>
                          {cert.date}
                        </span>
                      </div>
                      <div className="text-[13px] font-bold leading-snug" style={{ color: p.ink }}>
                        {cert.name}
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            /* MODE B: Compact Scannable Index with Live Hover Preview */
            <div
              className="rounded-3xl overflow-hidden divide-y"
              style={{
                background: p.bgElevated,
                border: `1px solid ${p.border}`,
                borderColor: p.border,
              }}
            >
              {filteredCerts.map((cert, i) => (
                <button
                  key={cert.name}
                  onClick={() => openCertByName(cert.name)}
                  onMouseEnter={() => setHoveredCert({ image: cert.image, name: cert.name })}
                  onMouseLeave={() => setHoveredCert(null)}
                  onMouseMove={(e) => setHoverPos({ x: e.clientX, y: e.clientY })}
                  className="w-full text-left px-5 py-3.5 flex items-center justify-between gap-4 transition-colors"
                  style={{
                    background: 'transparent',
                    borderColor: p.border,
                    cursor: 'pointer',
                  }}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="font-mono-tech text-[10.5px] shrink-0" style={{ color: p.inkMuted }}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="font-mono-tech text-[10px] font-bold uppercase px-2 py-0.5 rounded shrink-0" style={{ background: 'rgba(139,92,246,0.14)', color: '#a78bfa' }}>
                      {cert.issuer}
                    </span>
                    <span className="text-sm font-bold truncate" style={{ color: p.ink }}>
                      {cert.name}
                    </span>
                  </div>

                  <span className="font-mono-tech text-[11px] shrink-0" style={{ color: p.inkMuted }}>
                    {cert.date}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Desktop Hover Preview (for Compact Index mode) */}
      {hoveredCert && !activeCert && viewMode === 'index' && (
        <div
          className="hidden lg:block fixed pointer-events-none z-[140] w-64 rounded-xl overflow-hidden shadow-2xl"
          style={{
            left: Math.max(140, Math.min(hoverPos.x, window.innerWidth - 150)),
            top: Math.max(hoverPos.y, 220),
            transform: 'translate(-50%, calc(-100% - 16px))',
            border: '1px solid rgba(139, 92, 246, 0.45)',
            background: '#0a0a0c',
          }}
        >
          <img src={hoveredCert.image} alt={hoveredCert.name} className="w-full h-auto block object-contain" />
        </div>
      )}

      {/* Fullscreen Keyboard-Navigable Lightbox Modal */}
      {activeCert && activeLightboxIdx !== null && (
        <div
          onClick={() => setActiveLightboxIdx(null)}
          className="fixed inset-0 z-[220] flex items-center justify-center p-4 sm:p-8"
          style={{
            background: 'rgba(6, 6, 8, 0.9)',
            backdropFilter: 'blur(12px)',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full flex flex-col items-center gap-4 animate-modal-rise"
          >
            <div className="w-full flex items-center justify-between text-white">
              <div className="font-mono-tech text-xs text-white/70">
                {String(activeLightboxIdx + 1).padStart(2, '0')} / {CERTIFICATIONS.length} · {activeCert.issuer}
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    setActiveLightboxIdx(
                      (activeLightboxIdx - 1 + CERTIFICATIONS.length) % CERTIFICATIONS.length
                    )
                  }
                  className="w-9 h-9 rounded-lg flex items-center justify-center bg-white/10 hover:bg-white/20 text-white"
                  aria-label="Previous certificate"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  onClick={() =>
                    setActiveLightboxIdx((activeLightboxIdx + 1) % CERTIFICATIONS.length)
                  }
                  className="w-9 h-9 rounded-lg flex items-center justify-center bg-white/10 hover:bg-white/20 text-white"
                  aria-label="Next certificate"
                >
                  <ChevronRight size={16} />
                </button>
                <button
                  onClick={() => setActiveLightboxIdx(null)}
                  className="w-9 h-9 rounded-lg flex items-center justify-center bg-white/10 hover:bg-white/20 text-white"
                  aria-label="Close modal"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            <img
              src={activeCert.image}
              alt={activeCert.name}
              className="max-w-full max-h-[75vh] rounded-2xl object-contain shadow-2xl border border-white/10"
            />

            <div className="text-center">
              <div className="text-white font-bold text-base sm:text-lg">{activeCert.name}</div>
              <div className="font-mono-tech text-xs text-white/60 mt-1">
                {activeCert.issuer} · {activeCert.date}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
