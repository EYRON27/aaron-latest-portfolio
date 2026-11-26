import { HeroLeftPanel } from './HeroLeftPanel';
import { HeroRightPanel } from './HeroRightPanel';
import { CountUp } from './CountUp';
import { CERTIFICATIONS } from '../../data/portfolio';
import { useTheme } from '../../context/ThemeContext';
import { getPalette } from './themeTokens';

export function HeroSection() {
  const { isDark } = useTheme();
  const p = getPalette(isDark);

  const metrics = [
    {
      code: '01',
      value: <CountUp to={9} suffix="+" />,
      label: 'Production Systems Shipped',
      sub: 'Web, Full-Stack & Mobile',
    },
    {
      code: '02',
      value: <CountUp to={CERTIFICATIONS.length} />,
      label: 'Verified Industry Credentials',
      sub: 'Google UX · Microsoft AI',
    },
    {
      code: '03',
      value: 'FlyRank AI',
      label: 'Front-End AI Engineer',
      sub: 'Autonomous Organic Growth',
    },
    {
      code: '04',
      value: <CountUp to={100} suffix="%" />,
      label: 'Design-to-Code Ownership',
      sub: 'Figma Systems → Production',
    },
  ];

  return (
    <section
      id="home"
      className="pt-16 relative"
      style={{
        borderBottom: `1px solid ${p.border}`,
      }}
    >
      {/* Main Monumental Split Grid */}
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-[1.22fr_0.78fr] min-h-[calc(100vh-148px)]">
        <HeroLeftPanel />
        <HeroRightPanel />
      </div>

      {/* Architectural Bottom Telemetry & Proof Ribbon */}
      <div style={{ borderTop: `1px solid ${p.border}`, background: p.bgElevated }}>
        <div className="max-w-[1440px] mx-auto grid grid-cols-2 lg:grid-cols-4">
          {metrics.map((m, idx) => (
            <div
              key={m.code}
              className={`px-5 sm:px-8 py-5 flex flex-col justify-between gap-1.5 ${
                idx < 2 ? 'border-b lg:border-b-0' : ''
              } ${idx % 2 === 0 ? 'border-r' : 'lg:border-r'} ${
                idx === metrics.length - 1 ? 'lg:border-r-0' : ''
              }`}
              style={{
                borderColor: p.border,
              }}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-[10px] tracking-[0.16em]" style={{ color: p.accent }}>
                  /{m.code}
                </span>
                <span className="font-mono-tech text-[10px] hidden sm:inline" style={{ color: p.inkMuted }}>
                  {m.sub}
                </span>
              </div>
              <div
                className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-none mt-1"
                style={{ color: p.ink, letterSpacing: '-0.03em' }}
              >
                {m.value}
              </div>
              <div className="text-xs font-medium" style={{ color: p.inkSecondary }}>
                {m.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
