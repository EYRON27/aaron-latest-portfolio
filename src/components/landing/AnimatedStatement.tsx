import { useState, useEffect } from 'react';
import { ArrowRight, ExternalLink, Zap, Terminal, Pause, Play } from 'lucide-react';
import { REPO_STATEMENTS } from '../../data/portfolio';
import { useTheme } from '../../context/ThemeContext';
import { getPalette } from './themeTokens';
import { SpotlightCard } from './SpotlightCard';

export const AnimatedStatement = () => {
  const { isDark } = useTheme();
  const p = getPalette(isDark);

  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);

  const current = REPO_STATEMENTS[activeIdx] || REPO_STATEMENTS[0];

  useEffect(() => {
    if (isPaused) return;

    const interval = 50;
    const totalDuration = 4800;
    const increment = (interval / totalDuration) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setActiveIdx((curr) => (curr + 1) % REPO_STATEMENTS.length);
          return 0;
        }
        return prev + increment;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [isPaused, activeIdx]);

  const selectTab = (idx: number) => {
    setActiveIdx(idx);
    setProgress(0);
  };

  return (
    <SpotlightCard
      className="w-full rounded-2xl transition-colors duration-300"
      style={{
        background: p.bgElevated,
        border: `1px solid ${p.borderStrong}`,
      }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Top Hairline Accent */}
      <div
        className="h-[2px] w-full transition-all duration-300"
        style={{
          background: `linear-gradient(90deg, transparent, ${current.color}, transparent)`,
        }}
      />

      {/* Horizontal Numbered Filmstrip Tabs */}
      <div
        className="px-4 sm:px-5 py-3 flex items-center gap-2 overflow-x-auto no-scrollbar"
        style={{
          borderBottom: `1px solid ${p.border}`,
          background: p.bgSubtle,
        }}
      >
        <span
          className="font-mono-tech text-[10.5px] font-bold uppercase tracking-[0.14em] inline-flex items-center gap-1.5 shrink-0 pr-3"
          style={{
            color: p.inkSecondary,
            borderRight: `1px solid ${p.border}`,
          }}
        >
          <Terminal size={11} style={{ color: current.color }} />
          LOGS //
        </span>

        <div className="flex items-center gap-1.5 flex-1 overflow-x-auto no-scrollbar">
          {REPO_STATEMENTS.map((item, idx) => {
            const isActive = idx === activeIdx;
            const num = String(idx + 1).padStart(2, '0');
            return (
              <button
                key={item.id}
                onClick={() => selectTab(idx)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 shrink-0"
                style={{
                  background: isActive ? current.color : p.bg,
                  color: isActive ? '#ffffff' : p.inkSecondary,
                  border: `1px solid ${isActive ? current.color : p.border}`,
                  cursor: 'pointer',
                  boxShadow: isActive ? `0 6px 18px -6px ${current.color}` : 'none',
                }}
              >
                <span className="font-mono-tech text-[10px] opacity-80">{num}</span>
                <span>{item.project}</span>
              </button>
            );
          })}
        </div>

        <button
          onClick={() => setIsPaused((v) => !v)}
          className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
          style={{
            background: p.bg,
            border: `1px solid ${p.border}`,
            color: p.inkMuted,
            cursor: 'pointer',
          }}
          title={isPaused ? 'Resume' : 'Pause'}
          aria-label={isPaused ? 'Resume logs' : 'Pause logs'}
        >
          {isPaused ? <Play size={10} /> : <Pause size={10} />}
        </button>
      </div>

      {/* Horizontal Split Transformation Diff Bar */}
      <div
        key={current.id}
        className="px-4 sm:px-6 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 animate-kinetic-in"
      >
        <div className="flex flex-wrap items-center gap-2.5 text-sm">
          <span className="font-semibold" style={{ color: p.inkSecondary }}>
            Engineered
          </span>

          <span
            className="px-2.5 py-1 rounded-lg text-xs sm:text-[13px] font-semibold line-through"
            style={{
              background: isDark ? 'rgba(239, 68, 68, 0.12)' : 'rgba(239, 68, 68, 0.08)',
              border: isDark ? '1px solid rgba(239, 68, 68, 0.3)' : '1px solid rgba(239, 68, 68, 0.25)',
              color: isDark ? '#fca5a5' : '#b91c1c',
            }}
          >
            {current.from}
          </span>

          <ArrowRight size={14} style={{ color: current.color, flexShrink: 0 }} />

          <span
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs sm:text-[13.5px] font-bold"
            style={{
              background: `${current.color}18`,
              border: `1px solid ${current.color}55`,
              color: p.ink,
            }}
          >
            <Zap size={12} style={{ color: current.color }} />
            {current.to}
          </span>
        </div>

        {/* Outcome & Inspect */}
        <div className="flex flex-wrap items-center gap-3 shrink-0 lg:pl-4" style={{ borderLeft: 'none' }}>
          <div className="flex items-center gap-2">
            <span className="font-mono-tech text-[10px] font-bold uppercase tracking-wider" style={{ color: p.inkMuted }}>
              OUTCOME:
            </span>
            <span className="text-xs sm:text-sm font-bold" style={{ color: current.color }}>
              {current.benefit}
            </span>
          </div>

          {current.demo && (
            <a
              href={current.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors"
              style={{
                background: p.bg,
                border: `1px solid ${p.borderStrong}`,
                color: p.ink,
                textDecoration: 'none',
              }}
            >
              <span>Inspect</span>
              <ExternalLink size={11} style={{ color: current.color }} />
            </a>
          )}
        </div>
      </div>

      {/* Bottom Hairline Progress */}
      <div style={{ height: 2, width: '100%', background: p.border }}>
        <div
          style={{
            height: '100%',
            width: `${progress}%`,
            background: current.color,
            transition: 'width 0.05s linear',
          }}
        />
      </div>
    </SpotlightCard>
  );
};
