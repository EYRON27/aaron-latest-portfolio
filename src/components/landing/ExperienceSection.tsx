import { ArrowUpRight, Sparkles, MapPin, Calendar, Layers, Cpu, Zap } from 'lucide-react';
import { EXPERIENCE } from '../../data/portfolio';
import { useTheme } from '../../context/ThemeContext';
import { getPalette } from './themeTokens';

const FOCUS_PILLARS = [
  {
    icon: <Cpu size={14} />,
    title: 'AI-First Interfaces',
    desc: 'Designing and implementing autonomous organic growth features with clarity and speed.',
  },
  {
    icon: <Layers size={14} />,
    title: 'Scalable Architecture',
    desc: 'Writing modular React & TypeScript UI systems engineered for rapid iteration.',
  },
  {
    icon: <Zap size={14} />,
    title: 'Production Velocity',
    desc: 'Shipping responsive, high-performance user journeys directly into live customer environments.',
  },
];

export const ExperienceSection = () => {
  const { isDark } = useTheme();
  const p = getPalette(isDark);

  return (
    <section
      id="works"
      className="relative py-20 lg:py-28"
      style={{
        background: p.bg,
        borderBottom: `1px solid ${p.border}`,
      }}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div
          className="flex flex-wrap items-end justify-between gap-4 pb-8 mb-12"
          style={{ borderBottom: `1px solid ${p.border}` }}
        >
          <div>
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] mb-2" style={{ color: p.accent }}>
              04 / Professional Trajectory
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
              Where I&apos;m{' '}
              <span className="font-editorial italic font-normal" style={{ color: p.accent }}>
                shipping today.
              </span>
            </h2>
          </div>

          <span className="font-mono-tech text-xs" style={{ color: p.inkMuted }}>
            EXPERIENCE // LIVE ROLE
          </span>
        </div>

        {/* Experience Feature Spread */}
        <div className="space-y-6">
          {EXPERIENCE.map((exp, i) => (
            <article
              key={i}
              className="rounded-3xl overflow-hidden transition-all duration-300"
              style={{
                background: p.bgElevated,
                border: `1px solid ${p.borderStrong}`,
              }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left Metadata & Company Monogram Column */}
                <div
                  className="lg:col-span-4 p-7 sm:p-9 flex flex-col justify-between gap-8 border-b lg:border-b-0 lg:border-r"
                  style={{
                    borderColor: p.border,
                    background: isDark
                      ? 'linear-gradient(160deg, rgba(240,154,54,0.08) 0%, rgba(17,17,20,0) 65%)'
                      : 'linear-gradient(160deg, rgba(201,111,18,0.08) 0%, rgba(255,255,255,0) 65%)',
                  }}
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between">
                      <div
                        className="w-14 h-14 rounded-2xl flex items-center justify-center font-editorial italic text-3xl"
                        style={{
                          background: isDark ? '#0a0a0c' : '#141413',
                          color: '#34d399',
                          border: `1px solid ${p.borderStrong}`,
                        }}
                      >
                        y
                      </div>
                      <span
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em]"
                        style={{
                          background: p.emeraldSoft,
                          color: p.emerald,
                          border: `1px solid ${isDark ? 'rgba(52,211,153,0.28)' : 'rgba(5,150,105,0.25)'}`,
                        }}
                      >
                        <span className="w-1.5 h-1.5 rounded-full" style={{ background: p.emerald }} />
                        Active Role
                      </span>
                    </div>

                    <div>
                      <div className="text-xl font-extrabold tracking-tight" style={{ color: p.ink }}>
                        {exp.company}
                      </div>
                      <div className="text-xs font-medium mt-1" style={{ color: p.inkMuted }}>
                        {exp.type}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2.5 pt-5 font-mono-tech text-[11px]" style={{ borderTop: `1px solid ${p.border}`, color: p.inkSecondary }}>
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

                {/* Right Role Details & Focus Areas */}
                <div className="lg:col-span-8 p-7 sm:p-9 lg:p-10 flex flex-col justify-between gap-8">
                  <div className="space-y-5">
                    <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em]" style={{ color: p.accent }}>
                      Role Specification
                    </div>
                    <h3
                      className="m-0 text-2xl sm:text-3xl font-extrabold tracking-tight"
                      style={{ color: p.ink, letterSpacing: '-0.03em' }}
                    >
                      {exp.role}
                    </h3>
                    <p className="m-0 text-[15px] leading-[1.8]" style={{ color: p.inkSecondary }}>
                      {exp.description}
                    </p>

                    {/* 3 Impact Pillars */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
                      {FOCUS_PILLARS.map((pillar) => (
                        <div
                          key={pillar.title}
                          className="p-4 rounded-2xl space-y-2"
                          style={{
                            background: p.bg,
                            border: `1px solid ${p.border}`,
                          }}
                        >
                          <div className="inline-flex items-center gap-2 text-xs font-bold" style={{ color: p.ink }}>
                            <span style={{ color: p.accent }}>{pillar.icon}</span>
                            <span>{pillar.title}</span>
                          </div>
                          <p className="m-0 text-xs leading-relaxed" style={{ color: p.inkMuted }}>
                            {pillar.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Featured Announcement Link */}
                  {exp.link && (
                    <div className="pt-6" style={{ borderTop: `1px solid ${p.border}` }}>
                      <a
                        href={exp.link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between gap-4 p-4 rounded-2xl transition-all duration-200 hover:-translate-y-0.5"
                        style={{
                          background: p.bg,
                          border: `1px solid ${p.borderStrong}`,
                          textDecoration: 'none',
                        }}
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <span
                            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                            style={{
                              background: p.accentSoft,
                              color: p.accent,
                              border: `1px solid ${p.accentBorder}`,
                            }}
                          >
                            <Sparkles size={16} />
                          </span>
                          <div className="min-w-0">
                            <div className="font-mono-tech text-[10px] uppercase tracking-[0.14em]" style={{ color: p.inkMuted }}>
                              Featured Milestone · LinkedIn
                            </div>
                            <div className="text-sm font-bold truncate" style={{ color: p.ink }}>
                              {exp.link.text}
                            </div>
                          </div>
                        </div>
                        <span
                          className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          style={{
                            background: p.bgElevated,
                            border: `1px solid ${p.border}`,
                            color: p.accent,
                          }}
                        >
                          <ArrowUpRight size={15} />
                        </span>
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
