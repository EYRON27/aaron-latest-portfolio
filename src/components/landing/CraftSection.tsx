import { useState } from 'react';
import {
  Cpu,
  Layers,
  Globe,
  Smartphone,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../../data/portfolio';
import { useTheme } from '../../context/ThemeContext';
import { getPalette } from './themeTokens';

interface Discipline {
  num: string;
  title: string;
  tagline: string;
  description: string;
  icon: React.ReactNode;
  deliverables: string[];
  tools: string[];
  proof: { label: string; href: string };
  countLabel: string;
}

const DISCIPLINES: Discipline[] = [
  {
    num: '01',
    title: 'AI-Driven Frontend Engineering',
    tagline: 'Interfaces built for autonomous workflows & speed',
    description:
      'Architecting reactive, type-safe frontends that weave LLM capabilities, streaming outputs, and automation dashboards into calm, high-conversion user experiences.',
    icon: <Cpu size={18} />,
    deliverables: [
      'Component architectures in React, Next.js & TypeScript',
      'Streaming AI interfaces, copilots & growth dashboards',
      'Micro-interactions, motion choreography & accessibility',
    ],
    tools: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'AI Workflows'],
    proof: { label: 'FlyRank AI · Autopilot UI', href: '#works' },
    countLabel: 'Core Specialty',
  },
  {
    num: '02',
    title: 'Product UI/UX & Design Systems',
    tagline: 'Google-certified UX rigor from wireframe to token',
    description:
      'Turning ambiguous requirements into structured user journeys, interactive Figma prototypes, and scalable design token systems that look unmistakable in dark and light mode.',
    icon: <Layers size={18} />,
    deliverables: [
      'UX research, information architecture & rapid wireframing',
      'High-fidelity interactive prototypes & responsive grids',
      'Reusable token-driven component libraries',
    ],
    tools: ['Figma', 'Google UX Process', 'Design Tokens', 'Prototyping'],
    proof: { label: 'Schatzies Events · Live Site', href: 'https://www.schatziesevents.com/' },
    countLabel: 'Google Certified',
  },
  {
    num: '03',
    title: 'Full-Stack Web Applications',
    tagline: 'End-to-end systems engineered for real users',
    description:
      'Building complete web platforms with real-time Socket.IO collaboration, structured REST APIs, Clean Architecture backends, and reliable relational or Firebase data layers.',
    icon: <Globe size={18} />,
    deliverables: [
      'Real-time workspaces with WebSockets & live rooms',
      'Node.js / Express & ASP.NET Core MVC API backends',
      'Schema modeling in Prisma, MySQL, MSSQL & Supabase',
    ],
    tools: ['Node.js', 'Express', 'Prisma', 'Socket.IO', 'Supabase', 'SQL'],
    proof: { label: 'SyncStudy · Live Platform', href: 'https://sync-study-ten.vercel.app/' },
    countLabel: '4+ Shipped Apps',
  },
  {
    num: '04',
    title: 'Cross-Platform Mobile Craft',
    tagline: 'Native-feeling mobile products powered by Flutter',
    description:
      'Developing fast, intuitive mobile apps integrating camera OCR, real-time translation pipelines, and custom algorithmic features backed by Firebase.',
    icon: <Smartphone size={18} />,
    deliverables: [
      'Flutter & Dart responsive cross-platform UIs',
      'On-device OCR, translation & gamified learning flows',
      'Firebase auth, cloud persistence & custom algorithms',
    ],
    tools: ['Flutter', 'Dart', 'React Native', 'Firebase', 'Trie / Levenshtein'],
    proof: { label: 'LinguaLink · GitHub Repo', href: 'https://github.com/Uryegedon/smarttranslate' },
    countLabel: 'Mobile + AI',
  },
];

export const CraftSection = () => {
  const { isDark } = useTheme();
  const p = getPalette(isDark);
  const [activeIdx, setActiveIdx] = useState(0);

  const active = DISCIPLINES[activeIdx];

  return (
    <section
      id="services"
      className="relative py-20 lg:py-28"
      style={{
        background: p.bgElevated,
        borderBottom: `1px solid ${p.border}`,
      }}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div
          className="flex flex-wrap items-end justify-between gap-4 pb-8 mb-12"
          style={{ borderBottom: `1px solid ${p.border}` }}
        >
          <div>
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] mb-2" style={{ color: p.accent }}>
              03 / Craft &amp; Capabilities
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
              How I turn ideas into{' '}
              <span className="font-editorial italic font-normal" style={{ color: p.accent }}>
                shipped systems.
              </span>
            </h2>
          </div>

          <a
            href="#projects"
            className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold uppercase tracking-wider"
            style={{ color: p.accent, textDecoration: 'none' }}
          >
            <span>Explore Case Studies</span>
            <ArrowUpRight size={14} />
          </a>
        </div>

        {/* Interactive Split Capability Explorer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
          {/* Left Selector List */}
          <div className="lg:col-span-6 flex flex-col gap-3">
            {DISCIPLINES.map((d, idx) => {
              const selected = idx === activeIdx;
              return (
                <button
                  key={d.num}
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className="w-full text-left p-5 rounded-2xl transition-all duration-200 flex items-start gap-4"
                  style={{
                    background: selected ? p.bg : 'transparent',
                    border: `1px solid ${selected ? p.accentBorder : p.border}`,
                    cursor: 'pointer',
                    boxShadow: selected
                      ? isDark
                        ? '0 16px 36px -20px rgba(240,154,54,0.35)'
                        : '0 14px 32px -18px rgba(20,20,19,0.12)'
                      : 'none',
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors"
                    style={{
                      background: selected ? p.accentSoft : p.bgSubtle,
                      color: selected ? p.accent : p.inkMuted,
                      border: `1px solid ${selected ? p.accentBorder : p.border}`,
                    }}
                  >
                    {d.icon}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span
                        className="font-mono-tech text-[10px] uppercase tracking-[0.16em]"
                        style={{ color: selected ? p.accent : p.inkMuted }}
                      >
                        /{d.num} · {d.countLabel}
                      </span>
                      <ArrowUpRight
                        size={14}
                        style={{
                          color: selected ? p.accent : p.inkMuted,
                          transform: selected ? 'translate(2px, -2px)' : 'none',
                          transition: 'transform 0.2s ease',
                        }}
                      />
                    </div>
                    <div className="text-base font-bold" style={{ color: p.ink }}>
                      {d.title}
                    </div>
                    <div className="text-xs mt-0.5" style={{ color: p.inkSecondary }}>
                      {d.tagline}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Live Blueprint Specification Card */}
          <div
            key={active.num}
            className="lg:col-span-6 p-7 sm:p-9 rounded-3xl flex flex-col justify-between gap-8 animate-kinetic-in"
            style={{
              background: p.bg,
              border: `1px solid ${p.borderStrong}`,
            }}
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span
                  className="font-mono-tech text-[11px] uppercase tracking-[0.18em] px-3 py-1 rounded-full"
                  style={{
                    background: p.accentSoft,
                    border: `1px solid ${p.accentBorder}`,
                    color: p.accent,
                  }}
                >
                  Specification // {active.num}
                </span>
                <span className="font-mono-tech text-[11px]" style={{ color: p.inkMuted }}>
                  {active.countLabel}
                </span>
              </div>

              <div>
                <h3
                  className="m-0 text-2xl sm:text-3xl font-extrabold tracking-tight mb-3"
                  style={{ color: p.ink, letterSpacing: '-0.03em' }}
                >
                  {active.title}
                </h3>
                <p className="m-0 text-sm sm:text-[15px] leading-[1.75]" style={{ color: p.inkSecondary }}>
                  {active.description}
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em]" style={{ color: p.inkMuted }}>
                  Key Deliverables
                </div>
                {active.deliverables.map((item) => (
                  <div key={item} className="flex items-start gap-2.5 text-sm" style={{ color: p.ink }}>
                    <CheckCircle2 size={15} className="mt-0.5 shrink-0" style={{ color: p.accent }} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-5 pt-6" style={{ borderTop: `1px solid ${p.border}` }}>
              <div className="flex flex-wrap gap-2">
                {active.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1 rounded-lg font-mono-tech text-[11px] font-medium"
                    style={{
                      background: p.bgElevated,
                      border: `1px solid ${p.border}`,
                      color: p.inkSecondary,
                    }}
                  >
                    {tool}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em]" style={{ color: p.inkMuted }}>
                  Featured Proof
                </span>
                <a
                  href={active.proof.href}
                  target={active.proof.href.startsWith('http') ? '_blank' : undefined}
                  rel={active.proof.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="inline-flex items-center gap-1.5 text-xs font-bold"
                  style={{ color: p.accent, textDecoration: 'none' }}
                >
                  <span>{active.proof.label}</span>
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Complete Technical Stack Matrix (from SKILL_CATEGORIES) */}
        <div
          className="rounded-3xl overflow-hidden"
          style={{
            background: p.bg,
            border: `1px solid ${p.border}`,
          }}
        >
          <div
            className="px-6 py-4 flex flex-wrap items-center justify-between gap-2"
            style={{
              borderBottom: `1px solid ${p.border}`,
              background: p.bgSubtle,
            }}
          >
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] font-semibold" style={{ color: p.ink }}>
              Technical Stack Matrix
            </span>
            <span className="font-mono-tech text-[10px]" style={{ color: p.inkMuted }}>
              {SKILL_CATEGORIES.length} Domains · Verified in Production
            </span>
          </div>

          <div className="divide-y" style={{ borderColor: p.border }}>
            {SKILL_CATEGORIES.map((cat, idx) => (
              <div
                key={cat.title}
                className="px-6 py-4 grid grid-cols-1 md:grid-cols-[200px_1fr] gap-3 md:gap-6 items-center"
                style={{ borderColor: p.border }}
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono-tech text-[10px]" style={{ color: p.inkMuted }}>
                    0{idx + 1}
                  </span>
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ background: cat.color }}
                  />
                  <span className="text-sm font-bold" style={{ color: p.ink }}>
                    {cat.title}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={`${cat.title}-${skill}`}
                      className="px-3 py-1 rounded-full text-xs font-medium transition-colors"
                      style={{
                        background: p.bgElevated,
                        border: `1px solid ${p.border}`,
                        color: p.inkSecondary,
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
