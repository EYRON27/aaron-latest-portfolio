import { useState } from 'react';
import { Code2, Server, Database, Wrench, Users } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { SKILL_CATEGORIES } from '../../data/portfolio';

const skillCategories = SKILL_CATEGORIES.map((cat, i) => ({
  ...cat,
  icon: [Code2, Server, Database, Wrench, Users][i] ?? Code2,
}));

const Skills = () => {
  const { ref: headRef, visible: headVisible } = useScrollReveal(0.1);
  const [focusedCat, setFocusedCat] = useState<string>('All');

  const visibleCats =
    focusedCat === 'All'
      ? skillCategories
      : skillCategories.filter((c) => c.title === focusedCat);

  return (
    <section
      id="skills"
      className="py-28 border-t border-neutral-200/80 dark:border-white/10 relative z-10 overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Scene Slate Header */}
        <div
          ref={headRef as React.RefObject<HTMLDivElement>}
          className={`flex flex-wrap items-end justify-between gap-6 pb-8 mb-14 border-b border-neutral-200/80 dark:border-white/10 transition-all duration-700 ${
            headVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.24em] px-2.5 py-1 rounded border border-amber-500/40 bg-amber-500/10 text-amber-500">
                ACT V // SKILLS
              </span>
              <span className="h-px w-10 bg-amber-500/40" />
            </div>
            <h2
              className="m-0 font-extrabold tracking-tight text-neutral-900 dark:text-[#f5f2eb]"
              style={{ fontSize: 'clamp(2.2rem, 4.2vw, 3.8rem)', lineHeight: 1.0, letterSpacing: '-0.04em' }}
            >
              Tools &amp;{' '}
              <span className="font-editorial italic font-normal text-amber-500">
                technologies.
              </span>
            </h2>
          </div>

          {/* Interactive Rig Filter Switcher */}
          <div className="flex flex-wrap gap-2">
            {['All', ...skillCategories.map((c) => c.title)].map((tab) => {
              const active = focusedCat === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setFocusedCat(tab)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide border transition-all duration-200 ${
                    active
                      ? 'bg-amber-500 text-neutral-950 border-amber-500 shadow-[0_0_20px_rgba(245,158,11,0.35)]'
                      : 'border-neutral-300 dark:border-white/15 text-neutral-600 dark:text-neutral-400 hover:border-amber-500/50'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* ── CINEMA PRODUCTION RIG BAY GRID ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleCats.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.title}
                className={`group relative rounded-3xl p-6 sm:p-7 border border-neutral-200 dark:border-white/12 bg-white/70 dark:bg-[#0b0b10]/85 backdrop-blur-xl overflow-hidden transition-all duration-300 hover:-translate-y-1 ${
                  visibleCats.length === 5 && idx === 0 ? 'lg:col-span-2' : ''
                }`}
              >
                {/* Luminous Accent Top Bar */}
                <div
                  className="absolute top-0 inset-x-0 h-[2px] opacity-55 group-hover:opacity-100 transition-opacity"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${cat.color}, transparent)`,
                  }}
                />

                {/* Rig Header */}
                <div className="flex items-center justify-between gap-3 mb-6">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0"
                      style={{
                        background: `${cat.color}1c`,
                        border: `1px solid ${cat.color}40`,
                        color: cat.color,
                        boxShadow: `0 0 24px ${cat.color}18`,
                      }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-mono-tech text-[9.5px] uppercase tracking-[0.2em] text-neutral-500">
                        RIG // 0{idx + 1}
                      </div>
                      <h3 className="text-lg font-extrabold tracking-tight text-neutral-900 dark:text-white m-0">
                        {cat.title}
                      </h3>
                    </div>
                  </div>

                  <span
                    className="font-mono-tech text-[10px] font-bold px-2.5 py-1 rounded-full"
                    style={{
                      background: `${cat.color}16`,
                      color: cat.color,
                    }}
                  >
                    {cat.skills.length} tools
                  </span>
                </div>

                {/* Luminous Hardware Chips */}
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={`${cat.title}-${skill}`}
                      className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border border-neutral-200 dark:border-white/10 bg-neutral-100/80 dark:bg-white/[0.03] text-neutral-800 dark:text-neutral-200 transition-all duration-200 hover:-translate-y-0.5 cursor-default"
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = `${cat.color}80`;
                        e.currentTarget.style.color = cat.color;
                        e.currentTarget.style.boxShadow = `0 10px 26px -10px ${cat.color}65`;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = '';
                        e.currentTarget.style.color = '';
                        e.currentTarget.style.boxShadow = '';
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* ── DIRECTOR'S NOTE SLATE (Exact Original Footer Copy) ── */}
        <div className="mt-10 relative rounded-3xl p-7 sm:p-8 border border-amber-500/25 bg-amber-500/[0.04] backdrop-blur-xl overflow-hidden text-center">
          <div
            className="absolute top-0 inset-x-0 h-px"
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(245,158,11,0.65), transparent)',
            }}
          />
          <div className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-amber-500 mb-2">
            DIRECTOR&apos;S NOTE
          </div>
          <p className="text-neutral-600 dark:text-neutral-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto m-0">
            Currently deepening my expertise in{' '}
            <span className="text-amber-500 font-bold">React</span>,{' '}
            <span className="text-amber-500 font-bold">TypeScript</span>, and modern web development
            practices. Always eager to learn new tools and frameworks.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Skills;
