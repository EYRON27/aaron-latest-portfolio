import { Briefcase, ExternalLink, GraduationCap } from 'lucide-react';
import { HeroLeftPanel } from './HeroLeftPanel';
import { HeroRightPanel } from './HeroRightPanel';
import { AnimatedStatement } from './AnimatedStatement';
import { Typewriter } from './Typewriter';
import { CountUp } from './CountUp';
import { useTheme } from '../../context/ThemeContext';
import { getPalette } from './themeTokens';
import { SpotlightCard } from './SpotlightCard';

export function HeroSection() {
  const { isDark } = useTheme();
  const p = getPalette(isDark);

  const metrics = [
    {
      code: '01',
      label: 'Production Systems Built',
      num: 9,
      suffix: '+',
      color: '#f59e0b',
      pct: 82,
    },
    {
      code: '02',
      label: 'Professional Credentials',
      num: 15,
      suffix: '+',
      color: '#8b5cf6',
      pct: 90,
    },
    {
      code: '03',
      label: 'AI-Integrated Architecture',
      num: 100,
      suffix: '%',
      color: '#10b981',
      pct: 100,
    },
  ];

  return (
    <section
      id="home"
      className="relative pt-24 pb-14 lg:pt-24 lg:pb-16"
      style={{
        borderBottom: `1px solid ${p.border}`,
      }}
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-5">
        {/* ── 1. MONUMENTAL FULL-WIDTH ARCHITECTURAL MASTHEAD ── */}
        <SpotlightCard
          className="rounded-3xl px-6 sm:px-9 py-6 sm:py-8"
          style={{
            background: p.bgElevated,
            border: `1px solid ${p.borderStrong}`,
          }}
        >
          {/* Exact Affiliation Eyebrow Strip */}
          <div
            className="relative z-10 flex flex-wrap items-center justify-between gap-3 pb-4 mb-5"
            style={{ borderBottom: `1px solid ${p.border}` }}
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className="font-mono-tech text-[10.5px] font-bold uppercase tracking-[0.12em] px-2.5 py-1 rounded-md"
                style={{
                  color: p.accent,
                  background: p.accentSoft,
                  border: `1px solid ${p.accentBorder}`,
                }}
              >
                STUDIO EDITION // 2026
              </span>

              <a
                href="https://www.linkedin.com/posts/ca%C3%B1ada-aaron-m-352572352_flyrank-is-building-the-autopilot-for-organic-activity-7470102063142588416-0XyC"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono-tech text-[10.5px] font-bold uppercase tracking-[0.06em]"
                style={{ color: p.accent, textDecoration: 'none' }}
              >
                <Briefcase size={11} />
                <span>Front-End AI Engineer @ FlyRank</span>
                <ExternalLink size={10} />
              </a>

              <span
                className="inline-flex items-center gap-1.5 font-mono-tech text-[10.5px] font-bold uppercase tracking-[0.06em]"
                style={{ color: p.inkMuted }}
              >
                <GraduationCap size={12} />
                <span>QCU BSIT</span>
              </span>
            </div>

            {/* Live Dynamic Role Ticker on the Right of Masthead */}
            <div
              className="inline-flex items-center gap-2 text-sm sm:text-base font-bold"
              style={{ color: p.ink }}
            >
              <span style={{ color: p.accent, fontFamily: 'serif', fontStyle: 'italic' }}>—</span>
              <Typewriter
                words={[
                  'Front-End AI Engineer',
                  'Full-Stack Developer',
                  'UI/UX Architect',
                  'Digital Craftsman',
                ]}
              />
            </div>
          </div>

          {/* Edge-to-Edge Sculptural Display Name */}
          <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h1
              className="m-0 font-extrabold tracking-tight"
              style={{
                fontSize: 'clamp(3rem, 7.2vw, 6.4rem)',
                lineHeight: 0.94,
                letterSpacing: '-0.05em',
                color: p.ink,
              }}
            >
              Aaron M.{' '}
              <span
                className="font-editorial italic font-normal inline-block"
                style={{
                  fontSize: 'clamp(3.4rem, 8vw, 7.2rem)',
                  background: 'linear-gradient(135deg, #f97316 0%, #f59e0b 52%, #fbbf24 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  letterSpacing: '-0.02em',
                  lineHeight: 0.9,
                }}
              >
                Cañada.
              </span>
            </h1>

            <div className="font-mono-tech text-[10.5px] uppercase tracking-[0.18em] md:text-right pb-2" style={{ color: p.inkMuted }}>
              <div>01 / Portfolio Canvas</div>
              <div style={{ color: p.inkSecondary }}>Scroll or Press ⌘K</div>
            </div>
          </div>
        </SpotlightCard>

        {/* ── 2. 3-COLUMN ASYMMETRIC INTERACTIVE BENTO STAGE ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left Chamber: Statement + CTAs */}
          <div className="lg:col-span-4">
            <HeroLeftPanel />
          </div>

          {/* Center Stage: Interactive 3D QCU Pass + spec.ts + Stack */}
          <div className="lg:col-span-5">
            <HeroRightPanel />
          </div>

          {/* Right Rail: Vertical Telemetry Gauges (9+, 15+, 100%) */}
          <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
            {metrics.map((item) => (
              <SpotlightCard
                key={item.label}
                className="rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-3"
                style={{
                  background: p.bgElevated,
                  border: `1px solid ${p.borderStrong}`,
                }}
              >
                <div className="relative z-10 flex items-center justify-between">
                  <span
                    className="font-mono-tech text-[10.5px] font-bold px-2 py-0.5 rounded-md"
                    style={{
                      background: `${item.color}18`,
                      color: item.color,
                      border: `1px solid ${item.color}35`,
                    }}
                  >
                    /{item.code}
                  </span>
                  <span className="w-2 h-2 rounded-full" style={{ background: item.color }} />
                </div>

                <div className="relative z-10">
                  <div
                    className="text-4xl xl:text-[2.7rem] font-black tracking-tight leading-none"
                    style={{ color: item.color, letterSpacing: '-0.04em' }}
                  >
                    <CountUp to={item.num} suffix={item.suffix} />
                  </div>
                  <div className="text-xs sm:text-[13px] font-semibold mt-2" style={{ color: p.inkSecondary }}>
                    {item.label}
                  </div>
                </div>

                {/* Precision Gauge Hairline */}
                <div className="relative z-10 h-1.5 w-full rounded-full overflow-hidden" style={{ background: p.border }}>
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${item.pct}%`,
                      background: item.color,
                    }}
                  />
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>

        {/* ── 3. FULL-WIDTH INTERACTIVE TRANSFORMATION DIFF BAR ── */}
        <AnimatedStatement />
      </div>
    </section>
  );
}
