import { useState } from 'react';
import { Copy, Check, ArrowUpRight, MapPin, Briefcase, GraduationCap, Mail } from 'lucide-react';
import { PERSONAL, CONTACT, TECH_PILLS } from '../../data/portfolio';
import { useTheme } from '../../context/ThemeContext';
import { getPalette } from './themeTokens';

const PRINCIPLES = [
  {
    num: '01',
    title: 'Design-Engineered Precision',
    desc: 'Every margin, state transition, and typographic scale is intentional—bridging Figma prototypes directly into resilient production components.',
  },
  {
    num: '02',
    title: 'AI-Native Architecture',
    desc: 'Building interfaces that treat AI as an invisible superpower—streamlining organic growth, study workflows, and real-time productivity.',
  },
  {
    num: '03',
    title: 'Performance as Empathy',
    desc: 'Fast load times, clean keyboard navigation, responsive fluid layouts, and accessible contrast aren’t extras—they are baseline craft.',
  },
];

const MARQUEE_STACK = [
  ...TECH_PILLS,
  'Next.js',
  'Express',
  'Prisma',
  'Socket.IO',
  'ASP.NET Core',
  'AI Workflows',
  'UI/UX Research',
];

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
      className="relative py-20 lg:py-28"
      style={{
        background: p.bg,
        borderBottom: `1px solid ${p.border}`,
      }}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Eyebrow */}
        <div className="flex flex-wrap items-end justify-between gap-4 pb-8 mb-12" style={{ borderBottom: `1px solid ${p.border}` }}>
          <div>
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] mb-2" style={{ color: p.accent }}>
              02 / The Dossier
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
              Built at the edge of{' '}
              <span className="font-editorial italic font-normal" style={{ color: p.accent }}>
                design &amp; intelligence.
              </span>
            </h2>
          </div>
          <span className="font-mono-tech text-xs" style={{ color: p.inkMuted }}>
            PROFILE // AARON M. CAÑADA
          </span>
        </div>

        {/* Asymmetric Editorial Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Pull-Quote + Identity Ledger */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <blockquote
              className="m-0 p-6 sm:p-8 rounded-2xl relative overflow-hidden"
              style={{
                background: p.bgElevated,
                border: `1px solid ${p.border}`,
              }}
            >
              <span
                className="font-editorial text-6xl leading-none absolute top-3 left-5 select-none pointer-events-none"
                style={{ color: p.accent, opacity: 0.25 }}
              >
                &ldquo;
              </span>
              <p
                className="font-editorial italic text-2xl sm:text-[1.75rem] leading-[1.3] m-0 relative z-10 pt-3"
                style={{ color: p.ink }}
              >
                Good engineering solves the problem. Great craft makes the complexity disappear so
                the experience feels effortless.
              </p>
              <footer className="mt-5 flex items-center gap-3">
                <img
                  src={PERSONAL.photo}
                  alt={PERSONAL.name}
                  className="w-9 h-9 rounded-full object-cover"
                  style={{ border: `1.5px solid ${p.accentBorder}` }}
                />
                <div>
                  <div className="text-xs font-bold" style={{ color: p.ink }}>
                    {PERSONAL.name}
                  </div>
                  <div className="font-mono-tech text-[10px]" style={{ color: p.inkMuted }}>
                    Front-End AI Engineer · Aarvieve
                  </div>
                </div>
              </footer>
            </blockquote>

            {/* Architectural Identity Table */}
            <div
              className="rounded-2xl overflow-hidden"
              style={{
                background: p.bgElevated,
                border: `1px solid ${p.border}`,
              }}
            >
              {[
                {
                  icon: <MapPin size={13} />,
                  k: 'Base',
                  v: PERSONAL.location,
                },
                {
                  icon: <Briefcase size={13} />,
                  k: 'Current Role',
                  v: 'Front-End AI Engineer @ FlyRank AI',
                },
                {
                  icon: <GraduationCap size={13} />,
                  k: 'Education',
                  v: 'BS Information Technology · QCU',
                },
              ].map((row) => (
                <div
                  key={row.k}
                  className="px-5 py-3.5 flex items-center justify-between gap-4 text-xs"
                  style={{ borderBottom: `1px solid ${p.border}` }}
                >
                  <span className="inline-flex items-center gap-2 font-mono-tech uppercase tracking-wider text-[10px]" style={{ color: p.inkMuted }}>
                    <span style={{ color: p.accent }}>{row.icon}</span>
                    {row.k}
                  </span>
                  <span className="font-semibold text-right" style={{ color: p.ink }}>
                    {row.v}
                  </span>
                </div>
              ))}

              {/* Status + Email Copy Row */}
              <div className="px-5 py-3.5 flex items-center justify-between gap-3 text-xs" style={{ borderBottom: `1px solid ${p.border}` }}>
                <span className="font-mono-tech uppercase tracking-wider text-[10px]" style={{ color: p.inkMuted }}>
                  Status
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold" style={{ color: p.emerald }}>
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: p.emerald }} />
                  {PERSONAL.availability}
                </span>
              </div>

              <div className="px-5 py-3.5 flex items-center justify-between gap-3">
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="inline-flex items-center gap-2 text-xs font-semibold truncate"
                  style={{ color: p.ink, textDecoration: 'none' }}
                >
                  <Mail size={13} style={{ color: p.accent, flexShrink: 0 }} />
                  <span className="truncate">{CONTACT.email}</span>
                </a>
                <button
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 font-mono-tech text-[10px] uppercase px-2.5 py-1 rounded-md shrink-0 transition-colors"
                  style={{
                    background: copied ? p.emeraldSoft : p.bgSubtle,
                    border: `1px solid ${copied ? p.emerald : p.border}`,
                    color: copied ? p.emerald : p.inkSecondary,
                    cursor: 'pointer',
                  }}
                >
                  {copied ? <Check size={11} /> : <Copy size={11} />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Narrative Column */}
          <div className="lg:col-span-7 space-y-10">
            <div className="space-y-5">
              <p className="text-lg sm:text-xl font-medium leading-[1.65] m-0" style={{ color: p.ink }}>
                I&apos;m a developer and UI/UX architect from Quezon City combining academic rigor
                in Information Technology with real-world{' '}
                <span style={{ color: p.accent }}>AI-first frontend engineering</span>.
              </p>

              {PERSONAL.bio.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-[15px] leading-[1.82] m-0"
                  style={{ color: p.inkSecondary }}
                >
                  {paragraph}
                </p>
              ))}

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-bold transition-all duration-200 hover:-translate-y-0.5"
                  style={{
                    background: p.ink,
                    color: p.bg,
                    textDecoration: 'none',
                  }}
                >
                  <span>Start a Conversation</span>
                  <ArrowUpRight size={14} />
                </a>
                <a
                  href="#education"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-semibold transition-colors"
                  style={{
                    background: p.bgElevated,
                    border: `1px solid ${p.border}`,
                    color: p.inkSecondary,
                    textDecoration: 'none',
                  }}
                >
                  <span>View 22 Verified Credentials</span>
                </a>
              </div>
            </div>

            {/* 3 Engineering Principles */}
            <div>
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] mb-4" style={{ color: p.inkMuted }}>
                Operating Principles
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {PRINCIPLES.map((item) => (
                  <div
                    key={item.num}
                    className="p-5 rounded-2xl flex flex-col gap-2.5 transition-all duration-200 hover:-translate-y-0.5"
                    style={{
                      background: p.bgElevated,
                      border: `1px solid ${p.border}`,
                    }}
                  >
                    <span className="font-mono-tech text-[11px] font-semibold" style={{ color: p.accent }}>
                      /{item.num}
                    </span>
                    <h3 className="m-0 text-sm font-bold leading-snug" style={{ color: p.ink }}>
                      {item.title}
                    </h3>
                    <p className="m-0 text-xs leading-relaxed" style={{ color: p.inkSecondary }}>
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Subtle Tech Stack Marquee */}
            <div
              className="rounded-2xl py-3.5 overflow-hidden relative"
              style={{
                background: p.bgElevated,
                border: `1px solid ${p.border}`,
              }}
            >
              <div className="flex w-max animate-marquee gap-2.5 px-3">
                {[...MARQUEE_STACK, ...MARQUEE_STACK].map((tech, i) => (
                  <span
                    key={`${tech}-${i}`}
                    className="px-3.5 py-1.5 rounded-full font-mono-tech text-[11px] font-medium whitespace-nowrap"
                    style={{
                      background: p.bgSubtle,
                      border: `1px solid ${p.border}`,
                      color: p.inkSecondary,
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
