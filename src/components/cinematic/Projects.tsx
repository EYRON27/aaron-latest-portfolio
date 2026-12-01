import { useState } from 'react';
import { ExternalLink, Github, ArrowUpRight, Globe, ChevronLeft, ChevronRight, Film } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { PROJECTS } from '../../data/portfolio';

const projects = PROJECTS;

const Projects = () => {
  const { ref: headRef, visible: headVisible } = useScrollReveal(0.1);
  const [screeningIdx, setScreeningIdx] = useState(0);

  const active = projects[screeningIdx] || projects[0];

  const stepReel = (dir: -1 | 1) => {
    setScreeningIdx((i) => (i + dir + projects.length) % projects.length);
  };

  return (
    <section
      id="projects"
      className="py-28 border-t border-neutral-200/80 dark:border-white/10 relative z-10 overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Scene Slate Header */}
        <div
          ref={headRef as React.RefObject<HTMLDivElement>}
          className={`flex flex-wrap items-end justify-between gap-4 pb-8 mb-14 border-b border-neutral-200/80 dark:border-white/10 transition-all duration-700 ${
            headVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.24em] px-2.5 py-1 rounded border border-amber-500/40 bg-amber-500/10 text-amber-500">
                ACT VI // PROJECTS
              </span>
              <span className="h-px w-10 bg-amber-500/40" />
            </div>
            <h2
              className="m-0 font-extrabold tracking-tight text-neutral-900 dark:text-[#f5f2eb]"
              style={{ fontSize: 'clamp(2.2rem, 4.2vw, 3.8rem)', lineHeight: 1.0, letterSpacing: '-0.04em' }}
            >
              Selected{' '}
              <span className="font-editorial italic font-normal text-amber-500">work.</span>
            </h2>
          </div>

          <a
            href="https://github.com/EYRON27"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-4 py-2 rounded-full border border-neutral-300 dark:border-white/15 bg-white/60 dark:bg-white/[0.03] text-xs font-bold text-neutral-700 dark:text-neutral-200 hover:border-amber-500/60 hover:text-amber-500 transition-all"
          >
            <span>View all on GitHub</span>
            <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

        {/* ── THEATRICAL PREMIERE SCREENING ROOM ── */}
        <div
          key={active.title}
          className="relative rounded-3xl overflow-hidden border border-neutral-200 dark:border-white/15 bg-white/75 dark:bg-[#09090e]/90 backdrop-blur-xl mb-10 animate-kinetic-in"
          style={{
            boxShadow: `0 36px 90px -28px ${active.accent}35, 0 24px 60px -24px rgba(0,0,0,0.7)`,
          }}
        >
          {/* Ambient Top Projector Glow */}
          <div
            className="h-[2px] w-full"
            style={{
              background: `linear-gradient(90deg, transparent, ${active.accent}, transparent)`,
            }}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Widescreen 16:9 Cinema Projection Screen */}
            <div className="lg:col-span-7 flex flex-col border-b lg:border-b-0 lg:border-r border-neutral-200 dark:border-white/10">
              {/* Projector Bezel Header */}
              <div className="px-5 py-3 flex items-center justify-between gap-3 bg-neutral-100/80 dark:bg-black/50 border-b border-neutral-200 dark:border-white/10 font-mono-tech text-[10px] tracking-[0.16em] uppercase">
                <div className="flex items-center gap-2 min-w-0">
                  <Film size={12} style={{ color: active.accent }} className="shrink-0" />
                  <span className="font-bold truncate text-neutral-700 dark:text-neutral-200">
                    NOW SCREENING · {String(screeningIdx + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    onClick={() => stepReel(-1)}
                    className="w-7 h-7 rounded-full border border-neutral-300 dark:border-white/15 flex items-center justify-center text-neutral-700 dark:text-white hover:border-amber-500/60 hover:text-amber-500 transition-colors"
                    aria-label="Previous project"
                  >
                    <ChevronLeft size={13} />
                  </button>
                  <button
                    onClick={() => stepReel(1)}
                    className="w-7 h-7 rounded-full border border-neutral-300 dark:border-white/15 flex items-center justify-center text-neutral-700 dark:text-white hover:border-amber-500/60 hover:text-amber-500 transition-colors"
                    aria-label="Next project"
                  >
                    <ChevronRight size={13} />
                  </button>
                </div>
              </div>

              {/* Screen Surface */}
              <div
                className="relative h-[300px] sm:h-[380px] w-full overflow-hidden"
                style={{
                  background: `radial-gradient(circle at 50% 45%, ${active.accent}22 0%, #07070b 72%)`,
                }}
              >
                {active.demo ? (
                  <>
                    {/* Backdrop title while iframe loads */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none">
                      <span className="font-editorial italic text-5xl text-white/25">
                        {active.title}
                      </span>
                    </div>

                    <iframe
                      src={active.demo}
                      title={`${active.title} cinema preview`}
                      scrolling="no"
                      className="relative z-[1] w-[200%] h-[200%] border-0 origin-top-left pointer-events-none"
                      style={{ transform: 'scale(0.5)' }}
                      loading="lazy"
                    />

                    {/* Bottom Cinema Letterbox Fade + Open Live */}
                    <div
                      className="absolute z-[2] inset-x-0 bottom-0 p-4 flex items-center justify-between"
                      style={{
                        background:
                          'linear-gradient(to top, rgba(5,5,8,0.92) 0%, rgba(5,5,8,0.4) 60%, transparent 100%)',
                      }}
                    >
                      <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-white/75 flex items-center gap-2 truncate">
                        <Globe size={11} style={{ color: active.accent }} />
                        {active.demo.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                      </span>
                      <a
                        href={active.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold text-neutral-950 shrink-0 transition-transform hover:scale-105"
                        style={{ background: active.accent }}
                      >
                        <span>Open Live</span>
                        <ArrowUpRight size={12} />
                      </a>
                    </div>
                  </>
                ) : (
                  /* Theatrical Title Card Projection for Repo-Only Projects */
                  <div className="h-full w-full p-8 sm:p-10 flex flex-col justify-between relative">
                    <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.2em] text-white/50">
                      <span>DIRECTOR&apos;S CUT // REPOSITORY</span>
                      <span style={{ color: active.accent }}>{active.role}</span>
                    </div>
                    <div className="text-center my-auto">
                      <div className="font-editorial italic text-5xl sm:text-6xl text-white leading-none mb-3">
                        {active.title}
                      </div>
                      <div
                        className="h-px w-32 mx-auto"
                        style={{
                          background: `linear-gradient(90deg, transparent, ${active.accent}, transparent)`,
                        }}
                      />
                    </div>
                    <div className="flex flex-wrap justify-center gap-2">
                      {active.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-full font-mono-tech text-[10.5px] font-semibold text-white/90 border border-white/15 bg-white/5"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Program Notes */}
            <div className="lg:col-span-5 p-7 sm:p-9 flex flex-col justify-between gap-6">
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="font-mono-tech text-[11px] font-bold tracking-[0.18em]"
                    style={{ color: active.accent }}
                  >
                    SCENE {String(screeningIdx + 1).padStart(2, '0')}
                  </span>
                  {active.role && (
                    <span
                      className="px-3 py-1 rounded-full font-mono-tech text-[10px] font-bold tracking-widest uppercase"
                      style={{
                        background: `${active.accent}1a`,
                        color: active.accent,
                        border: `1px solid ${active.accent}45`,
                      }}
                    >
                      {active.role}
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-neutral-900 dark:text-white mb-3">
                    {active.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] leading-[1.82] text-neutral-600 dark:text-neutral-300 m-0">
                    {active.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {active.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-semibold rounded-full border border-neutral-200 dark:border-white/12 bg-neutral-100/80 dark:bg-white/[0.04] text-neutral-700 dark:text-neutral-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-5 border-t border-neutral-200 dark:border-white/10">
                <a
                  href={active.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold border border-neutral-300 dark:border-white/15 bg-neutral-100 dark:bg-white/[0.04] text-neutral-900 dark:text-white hover:border-amber-500/60 transition-all"
                >
                  <Github size={14} />
                  <span>GitHub</span>
                </a>

                {active.demo && (
                  <a
                    href={active.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-bold text-neutral-950 transition-transform hover:-translate-y-0.5"
                    style={{ background: active.accent }}
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight size={14} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* ── INTERACTIVE 35MM REEL SCENE CARDS (ALL 7 EXACT PROJECTS) ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((proj, idx) => {
            const isSelected = idx === screeningIdx;
            return (
              <div
                key={proj.title}
                onClick={() => setScreeningIdx(idx)}
                className="group relative rounded-2xl p-6 flex flex-col justify-between cursor-pointer overflow-hidden border transition-all duration-300 hover:-translate-y-1 backdrop-blur-xl"
                style={{
                  borderColor: isSelected ? `${proj.accent}80` : 'rgba(128,128,128,0.18)',
                  background: isSelected
                    ? `linear-gradient(145deg, ${proj.accent}14 0%, rgba(10,10,15,0.6) 100%)`
                    : 'rgba(128,128,128,0.035)',
                  boxShadow: isSelected ? `0 20px 50px -18px ${proj.accent}45` : 'none',
                }}
              >
                <div
                  className="absolute top-0 inset-x-0 h-[2px] transition-opacity"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${proj.accent}, transparent)`,
                    opacity: isSelected ? 1 : 0.25,
                  }}
                />

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className="font-mono-tech text-xs font-bold tracking-widest"
                      style={{ color: proj.accent }}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>

                    <div
                      className="flex items-center gap-2.5"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <a
                        href={proj.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-neutral-400 hover:text-amber-500 transition-colors"
                        aria-label={`${proj.title} GitHub`}
                      >
                        <Github className="w-4 h-4" />
                      </a>
                      {proj.demo && (
                        <a
                          href={proj.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-neutral-400 hover:text-amber-500 transition-colors"
                          aria-label={`${proj.title} Live Demo`}
                        >
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>

                  <h3 className="text-lg font-extrabold tracking-tight text-neutral-900 dark:text-white mb-2 group-hover:text-amber-500 transition-colors">
                    {proj.title}
                  </h3>

                  {proj.role && (
                    <span
                      className="inline-block px-2.5 py-0.5 rounded-full font-mono-tech text-[9.5px] font-bold tracking-widest uppercase mb-3"
                      style={{
                        background: `${proj.accent}18`,
                        color: proj.accent,
                        border: `1px solid ${proj.accent}35`,
                      }}
                    >
                      {proj.role}
                    </span>
                  )}

                  <p className="text-neutral-600 dark:text-neutral-400 text-xs sm:text-sm leading-relaxed mb-4 line-clamp-3">
                    {proj.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-neutral-200/70 dark:border-white/10">
                  {proj.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 text-[11px] font-medium rounded-full border border-neutral-200 dark:border-white/10 text-neutral-600 dark:text-neutral-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
