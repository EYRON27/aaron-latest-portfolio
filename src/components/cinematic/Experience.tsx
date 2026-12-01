import { useScrollReveal } from '../../hooks/useScrollReveal';
import { EXPERIENCE } from '../../data/portfolio';
import { ExternalLink, MapPin, Calendar, ArrowUpRight } from 'lucide-react';

const Experience = () => {
  const { ref: headRef, visible: headVisible } = useScrollReveal(0.1);

  return (
    <section
      id="experience"
      className="py-28 border-t border-neutral-200/80 dark:border-white/10 relative z-10"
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
                ACT III // EXPERIENCE
              </span>
              <span className="h-px w-10 bg-amber-500/40" />
            </div>
            <h2
              className="m-0 font-extrabold tracking-tight text-neutral-900 dark:text-[#f5f2eb]"
              style={{ fontSize: 'clamp(2.2rem, 4.2vw, 3.8rem)', lineHeight: 1.0, letterSpacing: '-0.04em' }}
            >
              Professional{' '}
              <span className="font-editorial italic font-normal text-amber-500">
                Background.
              </span>
            </h2>
          </div>

          {/* Live Equalizer Status */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10">
            <div className="flex items-end gap-[2.5px] h-3">
              {[0, 0.2, 0.4, 0.15].map((delay, idx) => (
                <span
                  key={idx}
                  className="w-[2px] h-full rounded-full bg-emerald-400 animate-signal"
                  style={{ animationDelay: `${delay}s` }}
                />
              ))}
            </div>
            <span className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-500">
              ON SET · ACTIVE
            </span>
          </div>
        </div>

        {/* Widescreen Theatrical Credit Plates */}
        <div className="space-y-8">
          {EXPERIENCE.map((exp, i) => (
            <div
              key={i}
              className="relative rounded-3xl overflow-hidden border border-neutral-200 dark:border-white/15 bg-white/70 dark:bg-[#0b0b10]/85 backdrop-blur-xl shadow-[0_28px_80px_-24px_rgba(0,0,0,0.6)]"
            >
              {/* Anamorphic Top Light Streak */}
              <div
                className="h-[2px] w-full"
                style={{
                  background:
                    'linear-gradient(90deg, transparent 0%, #22c55e 30%, #f59e0b 70%, transparent 100%)',
                }}
              />

              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left Poster Emblem & Production Telemetry */}
                <div
                  className="lg:col-span-4 p-8 sm:p-10 flex flex-col justify-between gap-8 border-b lg:border-b-0 lg:border-r border-neutral-200 dark:border-white/10"
                  style={{
                    background:
                      'radial-gradient(circle at 20% 20%, rgba(34,197,94,0.12), transparent 65%)',
                  }}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-[#07070a] border border-emerald-500/35 flex items-center justify-center shrink-0 shadow-[0_0_30px_rgba(34,197,94,0.2)]">
                      <span className="text-emerald-400 text-4xl font-editorial italic leading-none">
                        y
                      </span>
                    </div>
                    <div>
                      <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-emerald-500 mb-1">
                        FEATURED CREDIT
                      </div>
                      <div className="text-xl font-extrabold text-neutral-900 dark:text-white tracking-tight">
                        {exp.company}
                      </div>
                      <div className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                        {exp.type}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2.5 pt-5 border-t border-neutral-200 dark:border-white/10 font-mono-tech text-[11px] text-neutral-500 dark:text-neutral-400">
                    <div className="flex items-center gap-2">
                      <Calendar size={12} className="text-amber-500 shrink-0" />
                      <span>
                        {exp.date} &middot; {exp.duration}
                      </span>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin size={12} className="text-amber-500 mt-0.5 shrink-0" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                {/* Right Role Narrative & Theatrical Link Card */}
                <div className="lg:col-span-8 p-8 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
                  <div className="space-y-4">
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-amber-500">
                      CREDIT 0{i + 1} // ROLE
                    </span>
                    <h3 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-neutral-900 dark:text-white">
                      {exp.role}
                    </h3>
                    <p className="text-base sm:text-[17px] leading-[1.85] text-neutral-600 dark:text-neutral-300">
                      {exp.description}
                    </p>
                  </div>

                  {exp.link && (
                    <div className="pt-6 border-t border-neutral-200 dark:border-white/10">
                      <a
                        href={exp.link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-4 px-5 py-3.5 rounded-2xl border border-neutral-200 dark:border-white/15 bg-neutral-100/80 dark:bg-white/[0.04] hover:border-amber-500/60 hover:-translate-y-0.5 transition-all duration-300"
                      >
                        <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/35 flex items-center justify-center text-amber-500 shrink-0">
                          <ExternalLink size={15} />
                        </div>
                        <span className="text-sm font-bold text-neutral-900 dark:text-white">
                          {exp.link.text}
                        </span>
                        <ArrowUpRight
                          size={15}
                          className="text-amber-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
