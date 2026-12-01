import { useState, useEffect, useRef } from 'react';
import { RotateCcw } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import DraggableID from '../DraggableID';
import { STATS, TECH_PILLS, PERSONAL } from '../../data/portfolio';

const CountUp = ({ target, suffix = '' }: { target: number; suffix?: string }) => {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    let n = 0;
    const inc = target / 45;
    const t = setInterval(() => {
      n += inc;
      if (n >= target) {
        setVal(target);
        clearInterval(t);
      } else {
        setVal(Math.floor(n));
      }
    }, 18);
    return () => clearInterval(t);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
};

const SlateStat = ({
  index,
  number,
  suffix,
  label,
  color,
  delay,
}: {
  index: number;
  number: number;
  suffix: string;
  label: string;
  color: string;
  delay: number;
}) => {
  const { ref, visible } = useScrollReveal(0.15);
  const [hovered, setHovered] = useState(false);

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative rounded-2xl p-6 overflow-hidden transition-all duration-700 border backdrop-blur-md ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{
        transitionDelay: `${delay}ms`,
        borderColor: hovered ? `${color}66` : 'rgba(128,128,128,0.18)',
        background: hovered
          ? `linear-gradient(135deg, ${color}14 0%, rgba(10,10,14,0.45) 100%)`
          : 'rgba(128,128,128,0.04)',
        boxShadow: hovered ? `0 20px 50px -18px ${color}45` : 'none',
        transform: hovered ? 'translateY(-4px)' : undefined,
      }}
    >
      {/* Top Anamorphic Beam */}
      <div
        className="absolute top-0 inset-x-0 h-[2px] transition-opacity duration-300"
        style={{
          background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
          opacity: hovered ? 1 : 0.35,
        }}
      />

      <div className="flex items-center justify-between mb-3">
        <span className="font-mono-tech text-[10px] tracking-[0.2em] uppercase opacity-60">
          REEL // 0{index + 1}
        </span>
        <span
          className="w-2 h-2 rounded-full"
          style={{ background: color, boxShadow: `0 0 10px ${color}` }}
        />
      </div>

      <div
        className="font-editorial italic text-5xl sm:text-6xl leading-none mb-2 transition-colors duration-300"
        style={{ color: hovered ? color : undefined }}
      >
        <CountUp target={number} suffix={suffix} />
      </div>

      <div className="text-xs font-semibold tracking-wide uppercase text-neutral-500 dark:text-neutral-400">
        {label}
      </div>
    </div>
  );
};

const About = () => {
  const { ref: headRef, visible: headVisible } = useScrollReveal(0.1);
  const { ref: bodyRef, visible: bodyVisible } = useScrollReveal(0.1);
  const [passKey, setPassKey] = useState(0);

  return (
    <section
      id="about"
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
                ACT II // ABOUT ME
              </span>
              <span className="h-px w-10 bg-amber-500/40" />
            </div>
            <h2
              className="m-0 font-extrabold tracking-tight text-neutral-900 dark:text-[#f5f2eb]"
              style={{ fontSize: 'clamp(2.2rem, 4.2vw, 3.8rem)', lineHeight: 1.0, letterSpacing: '-0.04em' }}
            >
              I build things{' '}
              <span className="font-editorial italic font-normal text-amber-500">
                for the web.
              </span>
            </h2>
          </div>

          <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.2em] text-neutral-500">
            CHARACTER DOSSIER // 02
          </span>
        </div>

        {/* 3-Column Theatrical Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* ── LEFT: BACKSTAGE CAST PASS STAGE (DraggableID) ── */}
          <div
            className={`lg:col-span-4 relative rounded-3xl border border-neutral-200 dark:border-white/12 bg-white/60 dark:bg-[#0b0b10]/85 backdrop-blur-xl flex flex-col items-center justify-between p-6 overflow-visible transition-all duration-700 ${
              headVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {/* Overhead Volumetric Spotlight Cone */}
            <div
              className="pointer-events-none absolute top-0 inset-x-0 h-56 rounded-t-3xl"
              style={{
                background:
                  'radial-gradient(ellipse 65% 80% at 50% 0%, rgba(245,158,11,0.18), transparent 72%)',
              }}
            />

            <div className="w-full flex items-center justify-between font-mono-tech text-[10px] tracking-[0.18em] uppercase text-neutral-500 dark:text-neutral-400 relative z-10 mb-2">
              <span className="text-amber-500 font-semibold">CAST PASS // 23-2301</span>
              <button
                onClick={() => setPassKey((k) => k + 1)}
                className="inline-flex items-center gap-1 px-2 py-1 rounded border border-neutral-300 dark:border-white/15 hover:border-amber-500/60 hover:text-amber-500 transition-colors"
                style={{ background: 'transparent', cursor: 'pointer' }}
                title="Re-center ID Pass"
              >
                <RotateCcw size={10} />
                <span>Reset</span>
              </button>
            </div>

            <div className="py-2 flex justify-center relative z-20">
              <DraggableID key={passKey} photoSrc="/ME YARN.jpg" />
            </div>

            <div className="w-full pt-3 border-t border-neutral-200 dark:border-white/10 flex items-center justify-between font-mono-tech text-[10px] text-neutral-500 uppercase tracking-wider relative z-10">
              <span>Grab &amp; Drag 3D Pass</span>
              <span className="text-amber-500">QCU · BSIT</span>
            </div>
          </div>

          {/* ── CENTER: SCREENPLAY NARRATION BIO + TECH PILLS ── */}
          <div
            ref={bodyRef as React.RefObject<HTMLDivElement>}
            className={`lg:col-span-5 rounded-3xl border border-neutral-200 dark:border-white/12 bg-white/60 dark:bg-[#0b0b10]/75 backdrop-blur-xl p-7 sm:p-8 flex flex-col justify-between gap-8 transition-all duration-700 ${
              bodyVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="space-y-5">
              <div className="font-mono-tech text-[10px] tracking-[0.2em] uppercase text-amber-500 pb-3 border-b border-neutral-200 dark:border-white/10">
                NARRATIVE // MONOGRAPH
              </div>

              {PERSONAL.bio.map((text, i) => (
                <div key={i} className="grid grid-cols-[24px_1fr] gap-3 items-baseline">
                  <span className="font-mono-tech text-[10px] text-amber-500/80 font-bold">
                    0{i + 1}
                  </span>
                  <p
                    className={`m-0 text-[15px] leading-[1.82] ${
                      i === 0
                        ? 'text-neutral-900 dark:text-neutral-100 font-medium'
                        : 'text-neutral-600 dark:text-neutral-400'
                    }`}
                  >
                    {text}
                  </p>
                </div>
              ))}
            </div>

            {/* Tech Pills */}
            <div className="pt-5 border-t border-neutral-200 dark:border-white/10">
              <div className="font-mono-tech text-[9.5px] uppercase tracking-[0.2em] text-neutral-500 mb-3">
                Core Credits
              </div>
              <div className="flex flex-wrap gap-2">
                {TECH_PILLS.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 text-xs font-semibold rounded-full border border-neutral-300 dark:border-white/12 bg-white/70 dark:bg-white/[0.03] text-neutral-700 dark:text-neutral-300 hover:border-amber-500/60 hover:text-amber-500 hover:-translate-y-0.5 transition-all duration-200 cursor-default"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* ── RIGHT: 3 FILM-SLATE STAT PLATES ── */}
          <div className="lg:col-span-3 flex flex-col justify-between gap-4">
            {STATS.map((s, i) => (
              <SlateStat
                key={s.label}
                index={i}
                number={s.number}
                suffix={s.suffix}
                label={s.label}
                color={s.color}
                delay={100 + i * 110}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
