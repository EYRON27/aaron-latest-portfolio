import { useState, useEffect, useMemo } from 'react';
import {
  GraduationCap,
  Calendar,
  Award,
  CheckCircle2,
  X,
  ChevronLeft,
  ChevronRight,
  Search,
  Maximize2,
} from 'lucide-react';
import { EDUCATION, CERTIFICATIONS } from '../../data/portfolio';
import { useTheme } from '../../context/ThemeContext';
import { getPalette } from './themeTokens';

type CertFilter = 'All' | 'Google' | 'Microsoft' | 'Events';

export const EducationSection = () => {
  const { isDark } = useTheme();
  const p = getPalette(isDark);

  const [certFilter, setCertFilter] = useState<CertFilter>('All');
  const [certSearch, setCertSearch] = useState('');
  const [activeLightboxIdx, setActiveLightboxIdx] = useState<number | null>(null);
  const [hoveredCert, setHoveredCert] = useState<{ image: string; name: string } | null>(null);
  const [hoverPos, setHoverPos] = useState({ x: 0, y: 0 });

  const featuredSpecs = useMemo(
    () =>
      CERTIFICATIONS.filter(
        (c) =>
          c.name.includes('Google UX Design Specialization') ||
          c.name.includes('Google AI Specialization')
      ),
    []
  );

  const filteredCerts = useMemo(() => {
    return CERTIFICATIONS.filter((cert) => {
      const matchesFilter =
        certFilter === 'All'
          ? true
          : certFilter === 'Google'
            ? cert.issuer === 'Google'
            : certFilter === 'Microsoft'
              ? cert.issuer === 'Microsoft'
              : cert.category === 'Participation';

      const q = certSearch.trim().toLowerCase();
      const matchesSearch =
        !q || cert.name.toLowerCase().includes(q) || cert.issuer.toLowerCase().includes(q);

      return matchesFilter && matchesSearch;
    });
  }, [certFilter, certSearch]);

  // Keyboard navigation inside certificate lightbox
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
    Events: CERTIFICATIONS.filter((c) => c.category === 'Participation').length,
  };

  const activeCert = activeLightboxIdx !== null ? CERTIFICATIONS[activeLightboxIdx] : null;

  return (
    <section
      id="education"
      className="relative py-20 lg:py-28"
      style={{
        background: p.bg,
        borderBottom: `1px solid ${p.border}`,
      }}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
        {/* Section Header */}
        <div
          className="flex flex-wrap items-end justify-between gap-4 pb-8"
          style={{ borderBottom: `1px solid ${p.border}` }}
        >
          <div>
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] mb-2" style={{ color: p.accent }}>
              06 / Education &amp; Credentials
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
              Academic rigor &amp;{' '}
              <span className="font-editorial italic font-normal" style={{ color: p.accent }}>
                verified credentials.
              </span>
            </h2>
          </div>
          <span className="font-mono-tech text-xs" style={{ color: p.inkMuted }}>
            {EDUCATION.length} INSTITUTIONS · {CERTIFICATIONS.length} CERTIFICATES
          </span>
        </div>

        {/* ── Part 1: Academic Foundation ───────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {EDUCATION.map((edu, i) => (
            <div
              key={edu.institution}
              className="p-7 sm:p-8 rounded-3xl flex flex-col justify-between gap-6 transition-transform duration-200 hover:-translate-y-0.5"
              style={{
                background: p.bgElevated,
                border: `1px solid ${p.border}`,
              }}
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono-tech text-[11px] font-semibold"
                    style={{
                      background: p.accentSoft,
                      border: `1px solid ${p.accentBorder}`,
                      color: p.accent,
                    }}
                  >
                    <Calendar size={11} />
                    <span>{edu.period}</span>
                  </span>
                  <span className="font-mono-tech text-[10px] uppercase tracking-wider" style={{ color: p.inkMuted }}>
                    0{i + 1} · Academic
                  </span>
                </div>

                <div>
                  <h3 className="m-0 text-xl sm:text-2xl font-extrabold tracking-tight mb-1.5" style={{ color: p.ink }}>
                    {edu.degree}
                  </h3>
                  <div className="inline-flex items-center gap-2 text-sm font-semibold" style={{ color: p.inkSecondary }}>
                    <GraduationCap size={15} style={{ color: p.accent }} />
                    <span>{edu.institution}</span>
                  </div>
                </div>

                <p className="m-0 text-sm leading-relaxed" style={{ color: p.inkSecondary }}>
                  {edu.description}
                </p>
              </div>

              {edu.highlights && edu.highlights.length > 0 && (
                <div className="pt-5 space-y-2" style={{ borderTop: `1px solid ${p.border}` }}>
                  {edu.highlights.map((hl) => (
                    <div key={hl} className="flex items-start gap-2.5 text-xs" style={{ color: p.inkSecondary }}>
                      <CheckCircle2 size={13} className="mt-0.5 shrink-0" style={{ color: p.accent }} />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* ── Part 2: Flagship Specializations Spotlight ────────────────────── */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <Award size={16} style={{ color: p.accent }} />
              <h3 className="m-0 text-lg font-extrabold tracking-tight" style={{ color: p.ink }}>
                Flagship Specializations
              </h3>
            </div>
            <span className="font-mono-tech text-[11px]" style={{ color: p.inkMuted }}>
              Click any certificate to inspect full resolution
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredSpecs.map((spec) => (
              <button
                key={spec.name}
                onClick={() => openCertByName(spec.name)}
                className="group text-left rounded-3xl overflow-hidden transition-all duration-300 hover:-translate-y-1 flex flex-col sm:flex-row"
                style={{
                  background: p.bgElevated,
                  border: `1px solid ${p.borderStrong}`,
                  cursor: 'pointer',
                }}
              >
                <div className="sm:w-48 h-44 sm:h-auto shrink-0 relative overflow-hidden" style={{ background: p.bgSurface }}>
                  <img
                    src={spec.image}
                    alt={spec.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <span
                    className="absolute bottom-2.5 right-2.5 w-7 h-7 rounded-lg flex items-center justify-center bg-black/70 text-white"
                  >
                    <Maximize2 size={12} />
                  </span>
                </div>

                <div className="p-6 flex flex-col justify-between gap-3 flex-1">
                  <div>
                    <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] mb-1.5" style={{ color: p.accent }}>
                      {spec.issuer} · Specialization
                    </div>
                    <div className="text-lg font-extrabold leading-snug" style={{ color: p.ink }}>
                      {spec.name}
                    </div>
                  </div>
                  <div className="flex items-center justify-between font-mono-tech text-[11px]" style={{ color: p.inkMuted }}>
                    <span>Issued {spec.date}</span>
                    <span style={{ color: p.accent }}>Inspect →</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* ── Part 3: Curated Credentials Vault ─────────────────────────────── */}
        <div
          className="rounded-3xl overflow-hidden"
          style={{
            background: p.bgElevated,
            border: `1px solid ${p.border}`,
          }}
        >
          {/* Vault Toolbar */}
          <div
            className="p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4"
            style={{
              borderBottom: `1px solid ${p.border}`,
              background: p.bgSubtle,
            }}
          >
            <div className="flex flex-wrap items-center gap-2">
              {(['All', 'Google', 'Microsoft', 'Events'] as CertFilter[]).map((tab) => {
                const active = certFilter === tab;
                return (
                  <button
                    key={tab}
                    onClick={() => setCertFilter(tab)}
                    className="px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all"
                    style={{
                      background: active ? p.ink : p.bg,
                      color: active ? p.bg : p.inkSecondary,
                      border: `1px solid ${active ? p.ink : p.border}`,
                      cursor: 'pointer',
                    }}
                  >
                    {tab}{' '}
                    <span className="font-mono-tech text-[10px] opacity-70 ml-1">
                      {counts[tab]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            <div
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl w-full sm:w-64"
              style={{
                background: p.bg,
                border: `1px solid ${p.border}`,
              }}
            >
              <Search size={13} style={{ color: p.inkMuted }} />
              <input
                value={certSearch}
                onChange={(e) => setCertSearch(e.target.value)}
                placeholder="Filter credentials..."
                className="bg-transparent outline-none text-xs flex-1"
                style={{ color: p.ink }}
              />
            </div>
          </div>

          {/* Filtered Compact Credentials Grid */}
          <div className="p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredCerts.map((cert) => (
              <button
                key={cert.name}
                onClick={() => openCertByName(cert.name)}
                onMouseEnter={() => setHoveredCert({ image: cert.image, name: cert.name })}
                onMouseLeave={() => setHoveredCert(null)}
                onMouseMove={(e) => setHoverPos({ x: e.clientX, y: e.clientY })}
                className="text-left p-4 rounded-2xl transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between gap-3"
                style={{
                  background: p.bg,
                  border: `1px solid ${p.border}`,
                  cursor: 'pointer',
                }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span
                      className="font-mono-tech text-[10px] uppercase tracking-[0.12em] font-semibold"
                      style={{ color: p.accent }}
                    >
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

                <div className="flex items-center justify-between font-mono-tech text-[10px]" style={{ color: p.inkMuted }}>
                  <span>{cert.category}</span>
                  <span style={{ color: p.accent }}>View Cert</span>
                </div>
              </button>
            ))}

            {filteredCerts.length === 0 && (
              <div className="col-span-full py-10 text-center text-sm" style={{ color: p.inkMuted }}>
                No credentials match &ldquo;{certSearch}&rdquo;.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Desktop Floating Hover Preview */}
      {hoveredCert && !activeCert && (
        <div
          className="hidden lg:block fixed pointer-events-none z-[140] w-64 rounded-xl overflow-hidden shadow-2xl"
          style={{
            left: Math.max(140, Math.min(hoverPos.x, window.innerWidth - 150)),
            top: Math.max(hoverPos.y, 220),
            transform: 'translate(-50%, calc(-100% - 16px))',
            border: `1px solid ${p.accentBorder}`,
            background: '#0a0a0c',
          }}
        >
          <img
            src={hoveredCert.image}
            alt={hoveredCert.name}
            className="w-full h-auto block object-contain"
          />
        </div>
      )}

      {/* Fullscreen Keyboard-Navigable Certificate Lightbox */}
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
                {activeCert.issuer} · {activeCert.date} · Use ← → keys to browse
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
