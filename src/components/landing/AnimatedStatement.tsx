import { useState, useEffect } from 'react';
import { ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import { REPO_STATEMENTS } from '../../data/portfolio';
import { useTheme } from '../../context/ThemeContext';
import { getPalette } from './themeTokens';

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
    const totalDuration = 5200;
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
    <div
      className="w-full max-w-[660px]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div
        className="rounded-2xl overflow-hidden relative transition-colors duration-300"
        style={{
          background: p.bgElevated,
          border: `1px solid ${p.border}`,
          boxShadow: isDark
            ? '0 20px 50px -24px rgba(0, 0, 0, 0.75)'
            : '0 16px 40px -22px rgba(20, 20, 19, 0.1)',
        }}
      >
        {/* Top Index Header & Project Tabs */}
        <div
          className="px-4 py-2.5 flex items-center gap-2 overflow-x-auto no-scrollbar"
          style={{
            borderBottom: `1px solid ${p.border}`,
            background: p.bgSubtle,
          }}
        >
          <span
            className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.16em] shrink-0 pr-2"
            style={{ color: p.inkMuted, borderRight: `1px solid ${p.border}` }}
          >
            Shipped
          </span>

          <div className="flex items-center gap-1 flex-1 min-w-0 overflow-x-auto no-scrollbar">
            {REPO_STATEMENTS.map((item, idx) => {
              const isActive = idx === activeIdx;
              const num = String(idx + 1).padStart(2, '0');
              return (
                <button
                  key={item.id}
                  onClick={() => selectTab(idx)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium transition-all duration-200 shrink-0"
                  style={{
                    background: isActive ? p.accentSoft : 'transparent',
                    border: `1px solid ${isActive ? p.accentBorder : 'transparent'}`,
                    color: isActive ? p.ink : p.inkMuted,
                    cursor: 'pointer',
                  }}
                >
                  <span
                    className="font-mono-tech text-[10px]"
                    style={{ color: isActive ? p.accent : p.inkMuted }}
                  >
                    {num}
                  </span>
                  <span className={isActive ? 'font-semibold' : ''}>{item.project}</span>
                </button>
              );
            })}
          </div>

          <button
            onClick={() => setIsPaused((v) => !v)}
            className="shrink-0 w-6 h-6 rounded flex items-center justify-center transition-colors"
            style={{
              background: 'transparent',
              border: `1px solid ${p.border}`,
              color: p.inkMuted,
              cursor: 'pointer',
            }}
            title={isPaused ? 'Resume cycle' : 'Pause cycle'}
            aria-label={isPaused ? 'Resume project cycle' : 'Pause project cycle'}
          >
            {isPaused ? <Play size={10} /> : <Pause size={10} />}
          </button>
        </div>

        {/* Architectural Transformation Body */}
        <div key={current.id} className="p-4 sm:p-5 space-y-3.5 animate-kinetic-in">
          <div className="flex flex-wrap items-center gap-2 text-sm leading-relaxed">
            <span
              className="font-mono-tech text-[10px] uppercase tracking-[0.14em] px-2 py-0.5 rounded"
              style={{
                background: p.bgSubtle,
                border: `1px solid ${p.border}`,
                color: p.inkMuted,
              }}
            >
              {current.tag}
            </span>
            <span
              className="line-through decoration-1 text-[13px]"
              style={{
                color: p.inkMuted,
                textDecorationColor: isDark ? 'rgba(248,113,113,0.55)' : 'rgba(220,38,38,0.45)',
              }}
            >
              {current.from}
            </span>
            <ArrowRight size={13} style={{ color: p.accent, flexShrink: 0 }} />
            <span
              className="font-semibold text-[13.5px] px-2.5 py-0.5 rounded-md"
              style={{
                background: p.accentSoft,
                border: `1px solid ${p.accentBorder}`,
                color: p.ink,
              }}
            >
              {current.to}
            </span>
          </div>

          {/* Outcome Row */}
          <div
            className="pt-3 flex flex-wrap items-center justify-between gap-3"
            style={{ borderTop: `1px dashed ${p.border}` }}
          >
            <div className="flex items-baseline gap-2 min-w-0">
              <span
                className="font-mono-tech text-[10px] uppercase tracking-[0.14em] shrink-0"
                style={{ color: p.inkMuted }}
              >
                Outcome
              </span>
              <span className="text-[13px] font-semibold truncate" style={{ color: p.accent }}>
                {current.benefit}
              </span>
            </div>

            {current.demo && (
              <a
                href={current.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono-tech text-[11px] font-semibold px-2.5 py-1 rounded-md transition-colors"
                style={{
                  background: p.bgSubtle,
                  border: `1px solid ${p.border}`,
                  color: p.inkSecondary,
                  textDecoration: 'none',
                }}
              >
                <span>Inspect</span>
                <ArrowUpRight size={12} style={{ color: p.accent }} />
              </a>
            )}
          </div>
        </div>

        {/* Hairline Timer Bar */}
        <div
          style={{
            height: 2,
            width: '100%',
            background: p.border,
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${progress}%`,
              background: p.accent,
              transition: 'width 0.05s linear',
            }}
          />
        </div>
      </div>
    </div>
  );
};
