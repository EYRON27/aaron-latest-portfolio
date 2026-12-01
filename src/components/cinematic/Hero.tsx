import { useEffect, useRef, useState, lazy, Suspense } from 'react';
import { Mail, Github, Linkedin, Play, ArrowRight } from 'lucide-react';
const Avatar3DViewer = lazy(() => import('../Avatar3DViewer'));

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(max-width: 768px), (pointer: coarse)').matches;
  });
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px), (pointer: coarse)');
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);
  return isMobile;
}

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
const ScrambleText = ({ text, trigger }: { text: string; trigger: boolean }) => {
  const [displayed, setDisplayed] = useState(text);

  useEffect(() => {
    if (!trigger) return;
    let iter = 0;
    const interval = setInterval(() => {
      setDisplayed(
        text
          .split('')
          .map((ch, i) => {
            if (ch === ' ') return ' ';
            if (i < iter) return text[i];
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join('')
      );
      iter += 0.45;
      if (iter >= text.length) {
        setDisplayed(text);
        clearInterval(interval);
      }
    }, 36);
    return () => clearInterval(interval);
  }, [trigger, text]);

  return <>{displayed}</>;
};

const TypewriterText = ({ words }: { words: string[] }) => {
  const [index, setIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index % words.length];
    let timeout: ReturnType<typeof setTimeout>;
    if (!deleting && displayed.length < word.length) {
      timeout = setTimeout(() => setDisplayed(word.slice(0, displayed.length + 1)), 70);
    } else if (!deleting && displayed.length === word.length) {
      timeout = setTimeout(() => setDeleting(true), 2100);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(word.slice(0, displayed.length - 1)), 38);
    } else {
      setDeleting(false);
      setIndex((i) => i + 1);
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, index, words]);

  return (
    <span className="text-amber-500 font-medium tracking-wide">
      {displayed}
      <span
        className="inline-block w-[2px] h-[1em] bg-amber-500 ml-1 align-middle"
        style={{ animation: 'caret-blink 0.9s step-end infinite' }}
      />
    </span>
  );
};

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
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const inc = target / 45;
    const t = setInterval(() => {
      start += inc;
      if (start >= target) {
        setVal(target);
        clearInterval(t);
      } else {
        setVal(Math.floor(start));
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

interface HeroProps {
  onPlayReel?: () => void;
}

const Hero = ({ onPlayReel }: HeroProps) => {
  const isMobile = useIsMobile();
  const [mouse, setMouse] = useState({ x: 0.5, y: 0.5 });
  const [mounted, setMounted] = useState(false);
  const [scramble, setScramble] = useState(false);

  useEffect(() => {
    setMounted(true);
    const t = setTimeout(() => setScramble(true), 450);
    if (isMobile) return () => clearTimeout(t);
    const onMove = (e: MouseEvent) =>
      setMouse({ x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight });
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      clearTimeout(t);
      window.removeEventListener('mousemove', onMove);
    };
  }, [isMobile]);

  const px = isMobile ? 0 : (mouse.x - 0.5) * 16;
  const py = isMobile ? 0 : (mouse.y - 0.5) * 10;

  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center relative overflow-hidden pt-20 pb-16"
    >
      {/* Subtle Architectural Rule Framing Lines */}
      <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-px bg-gradient-to-r from-transparent via-amber-500/15 to-transparent" />

      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 w-full relative z-10">
        {/* Top Scene Slate Bar */}
        <div
          className={`flex flex-wrap items-center justify-between gap-3 pb-6 mb-10 border-b border-neutral-200/80 dark:border-white/10 transition-all duration-700 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.24em] px-2.5 py-1 rounded border border-amber-500/40 bg-amber-500/10 text-amber-500">
              ACT I // OPENING
            </span>
            <span className="h-px w-8 bg-amber-500/50 hidden sm:inline-block" />
            <span className="font-mono-tech text-[11px] font-semibold tracking-[0.2em] uppercase text-neutral-600 dark:text-amber-400/90">
              IT Student &amp; Developer
            </span>
          </div>

          <div className="flex items-center gap-3 font-mono-tech text-[10px] tracking-[0.18em] uppercase text-neutral-500 dark:text-neutral-400">
            <span className="hidden sm:inline">ANAMORPHIC · 70MM</span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-emerald-500/35 bg-emerald-500/10 text-emerald-500 font-semibold">
              <span className="relative flex w-1.5 h-1.5">
                <span className="absolute inset-0 rounded-full bg-emerald-500 animate-beacon" />
                <span className="relative w-1.5 h-1.5 rounded-full bg-emerald-500" />
              </span>
              Open to work
            </span>
          </div>
        </div>

        {/* Main Widescreen Feature Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* ── LEFT: OPENING TITLE SEQUENCE ── */}
          <div className="lg:col-span-7 space-y-7">
            {/* Monumental Film Title Lockup */}
            <div
              className="space-y-1 relative"
              style={{
                transform: isMobile ? undefined : `translate3d(${px * 0.25}px, ${py * 0.25}px, 0)`,
                transition: 'transform 0.15s ease-out',
              }}
            >
              <h1
                className={`font-extrabold tracking-tight leading-[0.9] text-neutral-900 dark:text-[#f5f2eb] transition-all duration-700 ${
                  mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{
                  fontSize: 'clamp(3.2rem, 7vw, 6.2rem)',
                  letterSpacing: '-0.045em',
                  transitionDelay: '120ms',
                }}
              >
                Aaron M.
              </h1>

              <h1
                className={`font-editorial italic font-normal leading-[0.88] transition-all duration-700 ${
                  mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{
                  fontSize: 'clamp(3.8rem, 8.2vw, 7.5rem)',
                  letterSpacing: '-0.02em',
                  transitionDelay: '220ms',
                  background: 'linear-gradient(135deg, #fde68a 0%, #f59e0b 48%, #d97706 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  filter: 'drop-shadow(0 12px 40px rgba(245,158,11,0.22))',
                }}
              >
                <ScrambleText text="Cañada" trigger={scramble} />
                <span style={{ WebkitTextFillColor: '#f59e0b' }}>.</span>
              </h1>

              {/* Anamorphic Golden Lens Flare Divider */}
              <div className="pt-3 flex items-center gap-3">
                <div
                  className="h-[1.5px] w-full max-w-md"
                  style={{
                    background:
                      'linear-gradient(90deg, #f59e0b 0%, rgba(245,158,11,0.5) 45%, rgba(139,92,246,0.25) 75%, transparent 100%)',
                    boxShadow: '0 0 18px rgba(245,158,11,0.55)',
                  }}
                />
              </div>
            </div>

            {/* Credit Subtitle Role (Exact Typewriter Words) */}
            <div
              className={`flex items-center gap-3 text-xl sm:text-2xl min-h-[2.2rem] transition-all duration-700 ${
                mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: '320ms' }}
            >
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-neutral-400 dark:text-neutral-500">
                ROLE //
              </span>
              <TypewriterText
                words={[
                  'Front End Developer',
                  'UI/UX Designer',
                  'Web Craftsman',
                  'Creative Coder',
                  'Problem Solver',
                ]}
              />
            </div>

            {/* Exact Opening Logline */}
            <p
              className={`text-lg sm:text-xl leading-relaxed max-w-xl text-neutral-600 dark:text-neutral-300 font-medium transition-all duration-700 ${
                mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: '420ms' }}
            >
              I turn{' '}
              <span className="text-neutral-900 dark:text-white font-bold bg-amber-500/15 border border-amber-500/30 px-2 py-0.5 rounded-md">
                &apos;just a Facebook page&apos;
              </span>{' '}
              into a high-converting website that brings in{' '}
              <strong className="text-amber-500 font-extrabold">real customers</strong>.
            </p>

            {/* Theatrical Action Dock */}
            <div
              className={`flex flex-wrap items-center gap-3.5 pt-2 transition-all duration-700 ${
                mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: '520ms' }}
            >
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-bold text-sm text-neutral-950 transition-all duration-300 hover:-translate-y-0.5"
                style={{
                  background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 55%, #d97706 100%)',
                  boxShadow: '0 12px 36px -8px rgba(245,158,11,0.55)',
                }}
              >
                <Mail className="w-4 h-4 transition-transform group-hover:rotate-12" />
                <span>Get In Touch</span>
              </a>

              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm border border-neutral-300 dark:border-white/15 bg-white/50 dark:bg-white/[0.03] backdrop-blur-md text-neutral-800 dark:text-neutral-100 hover:border-amber-500/60 hover:text-amber-500 transition-all duration-300"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>

              {onPlayReel && (
                <button
                  onClick={onPlayReel}
                  className="inline-flex items-center gap-2 px-4 py-3.5 rounded-full font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-neutral-600 dark:text-neutral-300 hover:text-amber-500 transition-colors"
                  style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}
                >
                  <span className="w-7 h-7 rounded-full border border-amber-500/45 bg-amber-500/10 flex items-center justify-center text-amber-500">
                    <Play size={11} className="ml-0.5" />
                  </span>
                  <span>Play Showreel</span>
                </button>
              )}
            </div>

            {/* Social Strip */}
            <div
              className={`flex items-center gap-3 pt-1 transition-all duration-700 ${
                mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: '620ms' }}
            >
              {[
                { href: 'https://github.com/EYRON27', Icon: Github, label: 'GitHub' },
                {
                  href: 'https://www.linkedin.com/in/ca%C3%B1ada-aaron-m-352572352/',
                  Icon: Linkedin,
                  label: 'LinkedIn',
                },
              ].map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-neutral-200 dark:border-white/10 bg-white/60 dark:bg-white/[0.03] text-xs font-semibold text-neutral-600 dark:text-neutral-300 hover:border-amber-500/50 hover:text-amber-500 transition-all"
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* ── RIGHT: OPTICAL CAMERA VIEWFINDER 3D STAGE ── */}
          <div
            className={`lg:col-span-5 flex flex-col items-center transition-all duration-1000 ${
              mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ transitionDelay: '300ms' }}
          >
            <div className="relative w-full max-w-[440px] rounded-3xl overflow-hidden border border-neutral-200/80 dark:border-white/15 bg-neutral-950/95 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.85)]">
              {/* Viewfinder Top Telemetry Bar */}
              <div className="px-4 py-2.5 flex items-center justify-between border-b border-white/10 bg-white/[0.03] font-mono-tech text-[10px] tracking-[0.16em] text-neutral-400">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                  <span className="text-white/90 font-semibold">CAM A · STUDIO 3D</span>
                </div>
                <span className="text-amber-400">f/1.4 · ISO 400</span>
              </div>

              {/* Optical Viewfinder Corner Brackets + 3D Avatar Viewer */}
              <div className="relative flex items-center justify-center p-2">
                <span className="pointer-events-none absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-amber-500/60 z-10" />
                <span className="pointer-events-none absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-amber-500/60 z-10" />
                <span className="pointer-events-none absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-amber-500/60 z-10" />
                <span className="pointer-events-none absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-amber-500/60 z-10" />

                <Suspense
                  fallback={
                    <div
                      style={{ width: isMobile ? 290 : 400, height: isMobile ? 290 : 380 }}
                      className="flex items-center justify-center font-mono-tech text-[10px] tracking-[0.2em] text-amber-500/70"
                    >
                      LOADING 3D STAGE…
                    </div>
                  }
                >
                  <Avatar3DViewer size={isMobile ? 290 : 400} />
                </Suspense>
              </div>

              {/* Integrated Production Credit Strip (Exact 9+ Projects, 9+ Certs, Available for hire) */}
              <div className="grid grid-cols-3 border-t border-white/10 bg-white/[0.025] divide-x divide-white/10">
                <div className="py-3.5 px-3 text-center">
                  <div className="text-lg font-black text-amber-400 leading-none">
                    <CountUp target={9} suffix="+" />
                  </div>
                  <div className="font-mono-tech text-[9.5px] uppercase tracking-wider text-neutral-400 mt-1.5">
                    Projects
                  </div>
                </div>
                <div className="py-3.5 px-3 text-center">
                  <div className="text-lg font-black text-violet-400 leading-none">
                    <CountUp target={9} suffix="+" />
                  </div>
                  <div className="font-mono-tech text-[9.5px] uppercase tracking-wider text-neutral-400 mt-1.5">
                    Certs
                  </div>
                </div>
                <div
                  className="py-3.5 px-2 text-center flex flex-col justify-center"
                  style={{
                    background: 'linear-gradient(135deg, rgba(245,158,11,0.22), rgba(217,119,6,0.12))',
                  }}
                >
                  <div className="text-[11px] font-bold text-amber-300 leading-tight">
                    ✦ Available
                  </div>
                  <div className="font-mono-tech text-[9.5px] text-amber-200/80 mt-0.5">
                    for hire
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Minimal Scroll Cue */}
      <button
        onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
        className={`hidden sm:flex absolute bottom-12 left-1/2 -translate-x-1/2 flex-col items-center gap-1.5 text-neutral-500 hover:text-amber-500 transition-all duration-300 z-10 ${
          mounted ? 'opacity-70 hover:opacity-100' : 'opacity-0'
        }`}
        style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}
      >
        <span className="font-mono-tech text-[9px] tracking-[0.26em] uppercase">Scroll</span>
        <div className="w-4 h-7 rounded-full border border-current flex items-start justify-center pt-1.5 overflow-hidden">
          <div className="w-1 h-1.5 rounded-full bg-amber-500 animate-scroll-dot" />
        </div>
      </button>
    </section>
  );
};

export default Hero;
