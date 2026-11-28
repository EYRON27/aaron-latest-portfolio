import { ExternalLink, MapPin, Calendar } from 'lucide-react';
import { EXPERIENCE } from '../../data/portfolio';
import { useTheme } from '../../context/ThemeContext';
import { getPalette } from './themeTokens';
import { SpotlightCard } from './SpotlightCard';

export const ExperienceSection = () => {
  const { isDark } = useTheme();
  const p = getPalette(isDark);

  return (
    <section
      id="works"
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
              04 // Experience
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
              Professional{' '}
              <span className="font-editorial italic font-normal" style={{ color: p.accent }}>
                Experience.
              </span>
            </h2>
          </div>

          {/* Live Signal Equalizer Indicator */}
          <div
            className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full"
            style={{
              background: p.emeraldSoft,
              border: `1px solid ${isDark ? 'rgba(52,211,153,0.3)' : 'rgba(5,150,105,0.25)'}`,
            }}
          >
            <div className="flex items-end gap-[2.5px] h-3">
              {[0, 0.2, 0.4, 0.15].map((delay, idx) => (
                <span
                  key={idx}
                  className="w-[2.5px] h-full rounded-full animate-signal"
                  style={{ background: p.emerald, animationDelay: `${delay}s` }}
                />
              ))}
            </div>
            <span className="font-mono-tech text-[10.5px] font-bold uppercase tracking-wider" style={{ color: p.emerald }}>
              Active Engagement
            </span>
          </div>
        </div>

        {/* Architectural Timeline Dossier Cards */}
        <div className="space-y-5">
          {EXPERIENCE.map((exp, i) => (
            <SpotlightCard
              key={i}
              className="rounded-3xl overflow-hidden"
              style={{
                background: p.bgElevated,
                border: `1px solid ${p.borderStrong}`,
              }}
            >
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12">
                {/* Left Identity & Timeline Column */}
                <div
                  className="lg:col-span-4 p-7 sm:p-8 flex flex-col justify-between gap-6 border-b lg:border-b-0 lg:border-r"
                  style={{
                    borderColor: p.border,
                    background: isDark
                      ? 'linear-gradient(155deg, rgba(34,197,94,0.09) 0%, transparent 65%)'
                      : 'linear-gradient(155deg, rgba(5,150,105,0.08) 0%, transparent 65%)',
                  }}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center shrink-0"
                      style={{
                        background: '#0b0b0e',
                        border: '1px solid rgba(255,255,255,0.12)',
                      }}
                    >
                      <span
                        className="font-editorial italic text-4xl font-bold"
                        style={{ color: '#22c55e' }}
                      >
                        y
                      </span>
                    </div>
                    <div>
                      <div className="text-xl font-extrabold tracking-tight" style={{ color: p.ink }}>
                        {exp.company}
                      </div>
                      <div className="text-xs font-semibold mt-0.5" style={{ color: p.inkMuted }}>
                        {exp.type}
                      </div>
                    </div>
                  </div>

                  <div
                    className="space-y-2 pt-5 font-mono-tech text-[11px]"
                    style={{ borderTop: `1px solid ${p.border}`, color: p.inkSecondary }}
                  >
                    <div className="flex items-center gap-2">
                      <Calendar size={12} style={{ color: p.accent }} />
                      <span>
                        {exp.date} · {exp.duration}
                      </span>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin size={12} className="mt-0.5 shrink-0" style={{ color: p.accent }} />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                {/* Right Role & Description Column */}
                <div className="lg:col-span-8 p-7 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <h3
                      className="m-0 text-2xl sm:text-3xl font-extrabold tracking-tight"
                      style={{ color: p.ink, letterSpacing: '-0.03em' }}
                    >
                      {exp.role}
                    </h3>
                    <p
                      className="m-0 text-[15px] sm:text-base leading-[1.8]"
                      style={{ color: p.inkSecondary }}
                    >
                      {exp.description}
                    </p>
                  </div>

                  {exp.link && (
                    <div className="pt-5" style={{ borderTop: `1px solid ${p.border}` }}>
                      <a
                        href={exp.link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-3.5 px-4 py-3 rounded-2xl transition-all duration-200 hover:-translate-y-0.5"
                        style={{
                          background: p.bg,
                          border: `1px solid ${p.borderStrong}`,
                          color: p.ink,
                          textDecoration: 'none',
                        }}
                      >
                        <span
                          className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                          style={{
                            background: p.accentSoft,
                            color: p.accent,
                            border: `1px solid ${p.accentBorder}`,
                          }}
                        >
                          <ExternalLink size={15} />
                        </span>
                        <span className="text-sm font-bold">{exp.link.text}</span>
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
};
