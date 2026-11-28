import { useState } from 'react';
import { Code2, Layers, Smartphone, Globe, ExternalLink, ArrowUpRight } from 'lucide-react';
import { SKILL_CATEGORIES, PROJECTS } from '../../data/portfolio';
import { useTheme } from '../../context/ThemeContext';
import { getPalette } from './themeTokens';
import { SpotlightCard } from './SpotlightCard';

const SERVICES = [
  {
    num: '01',
    icon: <Code2 size={20} />,
    label: 'Web Dev',
    count: 6,
    color: '#f59e0b',
    relatedCategory: 'Frontend',
    sampleProjects: ['Schatzies Events', 'Algorithm Portfolio', 'RL Phil Construction'],
  },
  {
    num: '02',
    icon: <Layers size={20} />,
    label: 'UI/UX',
    count: 3,
    color: '#8b5cf6',
    relatedCategory: 'Tools',
    sampleProjects: ['Schatzies Events', 'Algorithm Portfolio'],
  },
  {
    num: '03',
    icon: <Smartphone size={20} />,
    label: 'Mobile',
    count: 1,
    color: '#06b6d4',
    relatedCategory: 'Frontend',
    sampleProjects: ['LinguaLink'],
  },
  {
    num: '04',
    icon: <Globe size={20} />,
    label: 'Full-Stack',
    count: 2,
    color: '#10b981',
    relatedCategory: 'Backend',
    sampleProjects: ['SyncStudy', 'AarvieveLifeSync', 'MySuperSystem2025'],
  },
];

export const CraftSection = () => {
  const { isDark } = useTheme();
  const p = getPalette(isDark);

  const [expandedIdx, setExpandedIdx] = useState(0);
  const [activeSkillCat, setActiveSkillCat] = useState<string>('All');

  const visibleSkillCats =
    activeSkillCat === 'All'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.title === activeSkillCat);

  return (
    <section
      id="services"
      className="relative py-20 lg:py-24"
      style={{
        background: p.bg,
        borderBottom: `1px solid ${p.border}`,
      }}
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.2em] mb-2" style={{ color: p.accent }}>
              03 // What I Do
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
              How Can I{' '}
              <span className="font-editorial italic font-normal" style={{ color: p.accent }}>
                Help?
              </span>
            </h2>
          </div>

          <a
            href="#works"
            className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-full"
            style={{
              background: p.bgElevated,
              border: `1px solid ${p.borderStrong}`,
              color: p.accent,
              textDecoration: 'none',
            }}
          >
            <span>View All Work</span>
            <ExternalLink size={12} />
          </a>
        </div>

        {/* ── KINETIC EXPANDING HORIZONTAL ACCORDION SLATS ── */}
        <div className="flex flex-col lg:flex-row gap-3.5 lg:h-[310px]">
          {SERVICES.map((s, idx) => {
            const isOpen = idx === expandedIdx;
            const matchingCategory = SKILL_CATEGORIES.find((c) => c.title === s.relatedCategory);
            const matchingProjects = PROJECTS.filter((proj) =>
              s.sampleProjects.includes(proj.title)
            );

            return (
              <div
                key={s.label}
                onMouseEnter={() => setExpandedIdx(idx)}
                onClick={() => setExpandedIdx(idx)}
                className="rounded-3xl p-6 flex flex-col justify-between cursor-pointer overflow-hidden relative"
                style={{
                  flex: isOpen ? '2.8 1 0%' : '1 1 0%',
                  transition: 'flex 0.48s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease, background 0.25s ease',
                  background: isOpen
                    ? isDark
                      ? `linear-gradient(145deg, ${s.color}16 0%, ${p.bgElevated} 60%)`
                      : `linear-gradient(145deg, ${s.color}12 0%, ${p.bgElevated} 65%)`
                    : p.bgElevated,
                  border: `1px solid ${isOpen ? `${s.color}65` : p.border}`,
                  minHeight: isOpen ? 260 : 120,
                }}
              >
                {/* Top Index + Icon */}
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0"
                    style={{
                      background: `${s.color}1d`,
                      color: s.color,
                      border: `1px solid ${s.color}38`,
                    }}
                  >
                    {s.icon}
                  </div>
                  <span
                    className="font-mono-tech text-xs font-bold"
                    style={{ color: isOpen ? s.color : p.inkMuted }}
                  >
                    /{s.num}
                  </span>
                </div>

                {/* Middle Expanded Proof Content */}
                {isOpen && (
                  <div className="my-4 space-y-3 animate-kinetic-in">
                    <div className="flex flex-wrap gap-1.5">
                      {(matchingCategory?.skills || []).slice(0, 6).map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 rounded-lg font-mono-tech text-[10.5px] font-semibold"
                          style={{
                            background: p.bg,
                            border: `1px solid ${p.border}`,
                            color: p.inkSecondary,
                          }}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      {matchingProjects.map((proj) => (
                        <a
                          key={proj.title}
                          href={proj.demo || proj.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-lg"
                          style={{
                            background: `${s.color}18`,
                            color: s.color,
                            textDecoration: 'none',
                          }}
                        >
                          <span>{proj.title}</span>
                          <ArrowUpRight size={11} />
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {/* Bottom Service Title & Exact Project Count */}
                <div className="flex items-end justify-between gap-2 pt-3" style={{ borderTop: `1px solid ${p.border}` }}>
                  <div>
                    <div className="text-xl font-extrabold tracking-tight" style={{ color: p.ink }}>
                      {s.label}
                    </div>
                    <div className="font-mono-tech text-xs font-bold mt-0.5" style={{ color: s.color }}>
                      {s.count} Projects
                    </div>
                  </div>

                  {!isOpen && (
                    <span className="font-mono-tech text-[10px] uppercase tracking-wider hidden lg:inline" style={{ color: p.inkMuted }}>
                      Expand
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* ── INTERACTIVE FILTERABLE SKILLS DECK (Exact SKILL_CATEGORIES) ── */}
        <SpotlightCard
          className="rounded-3xl p-6 sm:p-7 space-y-5"
          style={{
            background: p.bgElevated,
            border: `1px solid ${p.border}`,
          }}
        >
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono-tech text-[10.5px] font-bold uppercase tracking-[0.18em]" style={{ color: p.ink }}>
              Technical Skills &amp; Tools
            </span>

            <div className="flex flex-wrap gap-1.5">
              {['All', ...SKILL_CATEGORIES.map((c) => c.title)].map((cat) => {
                const selected = activeSkillCat === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveSkillCat(cat)}
                    className="px-3 py-1.5 rounded-full text-xs font-semibold transition-all"
                    style={{
                      background: selected ? p.accent : p.bg,
                      color: selected ? p.accentInk : p.inkSecondary,
                      border: `1px solid ${selected ? p.accent : p.border}`,
                      cursor: 'pointer',
                    }}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
            {visibleSkillCats.map((cat) => (
              <div
                key={cat.title}
                className="p-4 rounded-2xl space-y-3"
                style={{
                  background: p.bg,
                  border: `1px solid ${p.border}`,
                }}
              >
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full" style={{ background: cat.color }} />
                  <span className="text-xs font-extrabold uppercase tracking-wider" style={{ color: p.ink }}>
                    {cat.title}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {cat.skills.map((skill) => (
                    <span
                      key={`${cat.title}-${skill}`}
                      className="px-2.5 py-1 rounded-lg text-[11.5px] font-medium"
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
        </SpotlightCard>
      </div>
    </section>
  );
};
