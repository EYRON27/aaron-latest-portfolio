import { useState } from 'react';
import { Copy, Check, ArrowUpRight, Mail, Radio, MapPin } from 'lucide-react';
import { PERSONAL, CONTACT, TECH_PILLS } from '../../data/portfolio';
import { useTheme } from '../../context/ThemeContext';
import { getPalette } from './themeTokens';
import { SpotlightCard } from './SpotlightCard';

export const AboutSection = () => {
  const { isDark } = useTheme();
  const p = getPalette(isDark);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(CONTACT.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="about"
      className="relative py-20 lg:py-24"
      style={{
        background: p.bg,
        borderBottom: `1px solid ${p.border}`,
      }}
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-6">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.2em] mb-2" style={{ color: p.accent }}>
              02 // About Me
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
              Get to Know{' '}
              <span className="font-editorial italic font-normal" style={{ color: p.accent }}>
                Me.
              </span>
            </h2>
          </div>
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em]" style={{ color: p.inkMuted }}>
            {PERSONAL.title}
          </span>
        </div>

        {/* ── ASYMMETRIC BENTO GRID ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Tile 1 (Cols 1-8): Exact PERSONAL.bio Narrative */}
          <SpotlightCard
            className="lg:col-span-8 rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6"
            style={{
              background: p.bgElevated,
              border: `1px solid ${p.borderStrong}`,
            }}
          >
            <div className="relative z-10 space-y-5">
              <div className="flex items-center justify-between pb-3" style={{ borderBottom: `1px solid ${p.border}` }}>
                <span className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.18em]" style={{ color: p.accent }}>
                  BIOGRAPHY // DOSSIER
                </span>
                <span className="font-mono-tech text-[10px]" style={{ color: p.inkMuted }}>
                  {PERSONAL.tagline}
                </span>
              </div>

              <div className="space-y-4">
                {PERSONAL.bio.map((paragraph, i) => (
                  <div key={i} className="grid grid-cols-[28px_1fr] gap-3 items-baseline">
                    <span className="font-mono-tech text-[10.5px] font-bold" style={{ color: p.accent }}>
                      0{i + 1}
                    </span>
                    <p
                      className="m-0 text-[15px] leading-[1.82]"
                      style={{ color: i === 0 ? p.ink : p.inkSecondary }}
                    >
                      {paragraph}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative z-10 pt-4 flex flex-wrap items-center justify-between gap-4" style={{ borderTop: `1px solid ${p.border}` }}>
              <div className="flex flex-wrap gap-1.5">
                {TECH_PILLS.map((pill) => (
                  <span
                    key={pill}
                    className="px-2.5 py-1 rounded-lg font-mono-tech text-[10.5px] font-medium"
                    style={{
                      background: p.bg,
                      border: `1px solid ${p.border}`,
                      color: p.inkSecondary,
                    }}
                  >
                    {pill}
                  </span>
                ))}
              </div>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold shrink-0 transition-transform hover:-translate-y-0.5"
                style={{
                  background: p.accent,
                  color: p.accentInk,
                  textDecoration: 'none',
                }}
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </SpotlightCard>

          {/* Tile 2 (Cols 9-12): Editorial Portrait Showcase */}
          <SpotlightCard
            className="lg:col-span-4 rounded-3xl overflow-hidden flex flex-col justify-between group"
            style={{
              background: p.bgElevated,
              border: `1px solid ${p.borderStrong}`,
            }}
          >
            <div className="relative flex-1 min-h-[280px] overflow-hidden">
              <img
                src={PERSONAL.photo}
                alt={PERSONAL.name}
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(to top, rgba(8,8,10,0.92) 0%, rgba(8,8,10,0.2) 45%, transparent 100%)',
                }}
              />
              <div className="absolute bottom-4 left-5 right-5 z-10">
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em]" style={{ color: p.accent }}>
                  {PERSONAL.title}
                </div>
                <div className="text-xl font-extrabold text-white tracking-tight mt-0.5">
                  {PERSONAL.name}
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* Tile 3 (4 cols): Animated Quezon City Radar Coordinates */}
          <SpotlightCard
            className="lg:col-span-4 rounded-3xl p-6 flex items-center justify-between gap-4"
            style={{
              background: p.bgElevated,
              border: `1px solid ${p.border}`,
            }}
          >
            <div className="relative z-10 space-y-1.5">
              <div className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.16em] inline-flex items-center gap-1.5" style={{ color: p.inkMuted }}>
                <MapPin size={11} style={{ color: p.accent }} />
                Location
              </div>
              <div className="text-base font-bold" style={{ color: p.ink }}>
                {PERSONAL.location}
              </div>
              <div className="font-mono-tech text-[10.5px]" style={{ color: p.inkMuted }}>
                14.6760° N, 121.0437° E
              </div>
            </div>

            {/* Live Concentric Radar Graphic */}
            <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
              <span className="absolute inset-0 rounded-full border" style={{ borderColor: p.borderStrong }} />
              <span className="absolute inset-2.5 rounded-full border" style={{ borderColor: p.border }} />
              <span
                className="absolute w-6 h-6 rounded-full animate-radar"
                style={{ border: `1.5px solid ${p.accent}` }}
              />
              <span
                className="relative w-2.5 h-2.5 rounded-full"
                style={{ background: p.accent, boxShadow: `0 0 12px ${p.accent}` }}
              />
            </div>
          </SpotlightCard>

          {/* Tile 4 (4 cols): Live Availability Status */}
          <SpotlightCard
            className="lg:col-span-4 rounded-3xl p-6 flex items-center justify-between gap-4"
            style={{
              background: p.bgElevated,
              border: `1px solid ${p.border}`,
            }}
          >
            <div className="relative z-10 space-y-1.5">
              <div className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.16em] inline-flex items-center gap-1.5" style={{ color: p.inkMuted }}>
                <Radio size={11} style={{ color: p.emerald }} />
                Status
              </div>
              <div className="text-base font-bold" style={{ color: p.emerald }}>
                {PERSONAL.availability}
              </div>
            </div>

            <span className="relative flex w-3.5 h-3.5 shrink-0">
              <span className="absolute inset-0 rounded-full animate-beacon" style={{ background: p.emerald }} />
              <span className="relative w-3.5 h-3.5 rounded-full" style={{ background: p.emerald }} />
            </span>
          </SpotlightCard>

          {/* Tile 5 (4 cols): Direct Email One-Click Copy */}
          <SpotlightCard
            className="lg:col-span-4 rounded-3xl p-6 flex items-center justify-between gap-3"
            style={{
              background: p.bgElevated,
              border: `1px solid ${p.border}`,
            }}
          >
            <div className="relative z-10 min-w-0 space-y-1.5">
              <div className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.16em] inline-flex items-center gap-1.5" style={{ color: p.inkMuted }}>
                <Mail size={11} style={{ color: p.accent }} />
                Email
              </div>
              <a
                href={`mailto:${CONTACT.email}`}
                className="block text-sm font-bold truncate"
                style={{ color: p.ink, textDecoration: 'none' }}
              >
                {CONTACT.email}
              </a>
            </div>

            <button
              onClick={handleCopy}
              className="relative z-10 shrink-0 px-3 py-2 rounded-xl font-mono-tech text-[10.5px] font-bold uppercase inline-flex items-center gap-1.5 transition-all"
              style={{
                background: copied ? p.emeraldSoft : p.bg,
                border: `1px solid ${copied ? p.emerald : p.borderStrong}`,
                color: copied ? p.emerald : p.ink,
                cursor: 'pointer',
              }}
            >
              {copied ? <Check size={12} /> : <Copy size={12} />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
};
