import { useState } from 'react';
import {
  Copy,
  Check,
  CreditCard,
  Terminal,
  Cpu,
  RotateCcw,
  Move,
} from 'lucide-react';
import { PERSONAL, CONTACT } from '../../data/portfolio';
import { useTheme } from '../../context/ThemeContext';
import DraggableID from '../DraggableID';
import { getPalette } from './themeTokens';
import { SpotlightCard } from './SpotlightCard';

export const HeroRightPanel = () => {
  const { isDark } = useTheme();
  const p = getPalette(isDark);

  const [activeTab, setActiveTab] = useState<'id' | 'code' | 'stack'>('id');
  const [passKey, setPassKey] = useState(0);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(CONTACT.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const techBadges = [
    { name: 'React', color: '#61dafb', bg: 'rgba(97, 218, 251, 0.12)', border: 'rgba(97, 218, 251, 0.3)' },
    { name: 'TypeScript', color: '#3178c6', bg: 'rgba(49, 120, 198, 0.12)', border: 'rgba(49, 120, 198, 0.3)' },
    { name: 'Next.js', color: isDark ? '#ffffff' : '#131312', bg: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(19, 19, 18, 0.06)', border: isDark ? 'rgba(255, 255, 255, 0.24)' : 'rgba(19, 19, 18, 0.2)' },
    { name: 'Tailwind CSS', color: '#38bdf8', bg: 'rgba(56, 189, 248, 0.12)', border: 'rgba(56, 189, 248, 0.3)' },
    { name: 'AI Workflows', color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.12)', border: 'rgba(245, 158, 11, 0.3)' },
    { name: 'Node.js', color: '#22c55e', bg: 'rgba(34, 197, 94, 0.12)', border: 'rgba(34, 197, 94, 0.3)' },
    { name: 'Figma UI/UX', color: '#f43f5e', bg: 'rgba(244, 63, 94, 0.12)', border: 'rgba(244, 63, 94, 0.3)' },
    { name: 'Python', color: '#eab308', bg: 'rgba(234, 179, 8, 0.12)', border: 'rgba(234, 179, 8, 0.3)' },
  ];

  return (
    <SpotlightCard
      allowOverflow={activeTab === 'id'}
      className="h-full rounded-3xl flex flex-col justify-between relative"
      style={{
        background: isDark
          ? 'radial-gradient(circle at 50% 35%, rgba(245,158,11,0.1) 0%, #101014 68%)'
          : 'radial-gradient(circle at 50% 35%, rgba(217,119,6,0.1) 0%, #ffffff 68%)',
        border: `1px solid ${p.borderStrong}`,
      }}
    >
      {/* Blueprint Dot Background */}
      <div
        className="absolute inset-0 rounded-3xl pointer-events-none"
        style={{
          backgroundImage: isDark
            ? 'radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)'
            : 'radial-gradient(circle, rgba(20,20,19,0.08) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
          maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 80% at 50% 50%, black 35%, transparent 100%)',
        }}
      />

      {/* Top Specimen Header */}
      <div
        className="relative z-10 px-5 py-3 rounded-t-3xl flex items-center justify-between gap-2"
        style={{
          borderBottom: `1px solid ${p.border}`,
          background: p.bgSubtle,
        }}
      >
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ background: p.accent, boxShadow: `0 0 8px ${p.accent}` }} />
          <span className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.16em]" style={{ color: p.inkSecondary }}>
            CONSOLE // AARON.DEV
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {activeTab === 'id' && (
            <button
              onClick={() => setPassKey((k) => k + 1)}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-md font-mono-tech text-[10px] uppercase"
              style={{
                background: p.bg,
                border: `1px solid ${p.border}`,
                color: p.inkMuted,
                cursor: 'pointer',
              }}
              title="Reset 3D Pass Position"
            >
              <RotateCcw size={10} />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Center Stage */}
      <div className="relative z-20 flex-1 flex flex-col items-center justify-center p-4 sm:p-5 min-h-[430px]">
        {/* Architectural Registration Corners */}
        <span className="absolute top-3 left-3.5 font-mono-tech text-[11px] pointer-events-none select-none" style={{ color: p.borderStrong }}>┌</span>
        <span className="absolute top-3 right-3.5 font-mono-tech text-[11px] pointer-events-none select-none" style={{ color: p.borderStrong }}>┐</span>
        <span className="absolute bottom-3 left-3.5 font-mono-tech text-[11px] pointer-events-none select-none" style={{ color: p.borderStrong }}>└</span>
        <span className="absolute bottom-3 right-3.5 font-mono-tech text-[11px] pointer-events-none select-none" style={{ color: p.borderStrong }}>┘</span>

        {/* TAB 1: Interactive 3D Draggable ID Pass */}
        {activeTab === 'id' && (
          <div className="flex flex-col items-center justify-center w-full animate-kinetic-in">
            <div
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono-tech text-[10px] mb-1"
              style={{
                background: p.bg,
                border: `1px solid ${p.border}`,
                color: p.inkMuted,
              }}
            >
              <Move size={10} style={{ color: p.accent }} />
              <span>Interactive 3D Pass — Grab &amp; Drag</span>
            </div>

            <div className="flex justify-center w-full">
              <DraggableID
                key={passKey}
                photoSrc={PERSONAL.photo}
                name={PERSONAL.name}
                role="Front-End AI Engineer"
                school="Quezon City University"
                idNumber="23-2301"
              />
            </div>
          </div>
        )}

        {/* TAB 2: Exact spec.ts Terminal */}
        {activeTab === 'code' && (
          <div
            className="w-full rounded-2xl p-5 font-mono-tech text-[12px] leading-[1.7] animate-kinetic-in"
            style={{
              background: isDark ? '#09090d' : '#141418',
              color: '#f8fafc',
              border: `1px solid ${p.border}`,
            }}
          >
            <div style={{ color: '#64748b', marginBottom: 6 }}>{'// Architectural System Spec'}</div>
            <div>
              <span style={{ color: '#f43f5e' }}>const</span>{' '}
              <span style={{ color: '#38bdf8' }}>aaronCanada</span>:{' '}
              <span style={{ color: '#fbbf24' }}>Developer</span> = &#123;
            </div>
            <div className="pl-4">
              <span style={{ color: '#94a3b8' }}>role</span>:{' '}
              <span style={{ color: '#4ade80' }}>&apos;Front-End AI Engineer&apos;</span>,
            </div>
            <div className="pl-4">
              <span style={{ color: '#94a3b8' }}>company</span>:{' '}
              <span style={{ color: '#4ade80' }}>&apos;FlyRank AI&apos;</span>,
            </div>
            <div className="pl-4">
              <span style={{ color: '#94a3b8' }}>education</span>:{' '}
              <span style={{ color: '#4ade80' }}>&apos;BSIT @ Quezon City University&apos;</span>,
            </div>
            <div className="pl-4">
              <span style={{ color: '#94a3b8' }}>coreStack</span>: [
              <span style={{ color: '#60a5fa' }}>&apos;React&apos;</span>,{' '}
              <span style={{ color: '#60a5fa' }}>&apos;TypeScript&apos;</span>,{' '}
              <span style={{ color: '#60a5fa' }}>&apos;Next.js&apos;</span>,{' '}
              <span style={{ color: '#60a5fa' }}>&apos;Python&apos;</span>],
            </div>
            <div className="pl-4">
              <span style={{ color: '#94a3b8' }}>mission</span>:{' '}
              <span style={{ color: '#f59e0b' }}>&apos;Building Autonomous AI Experiences&apos;</span>,
            </div>
            <div className="pl-4">
              <span style={{ color: '#94a3b8' }}>status</span>:{' '}
              <span style={{ color: '#34d399' }}>&apos;Ready for Commission&apos;</span>
            </div>
            <div>&#125;;</div>

            <div className="mt-4 pt-3" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
              <button
                onClick={handleCopyEmail}
                className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-[11px] font-semibold transition-all"
                style={{
                  background: 'rgba(245,158,11,0.12)',
                  border: '1px solid rgba(245,158,11,0.35)',
                  color: '#fbbf24',
                  cursor: 'pointer',
                }}
              >
                <span className="truncate">&gt; copyEmail({CONTACT.email})</span>
                <span className="inline-flex items-center gap-1 shrink-0">
                  {copied ? (
                    <>
                      <Check size={11} style={{ color: '#22c55e' }} />
                      <span style={{ color: '#22c55e' }}>COPIED!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={11} />
                      <span>EXEC</span>
                    </>
                  )}
                </span>
              </button>
            </div>
          </div>
        )}

        {/* TAB 3: Exact Core Architecture Stack */}
        {activeTab === 'stack' && (
          <div className="w-full p-2 space-y-4 animate-kinetic-in">
            <div
              className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.12em]"
              style={{ color: p.inkMuted }}
            >
              PRIMARY PROFICIENCIES &amp; RUNTIMES
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {techBadges.map((badge) => (
                <div
                  key={badge.name}
                  className="px-3.5 py-2.5 rounded-xl flex items-center justify-between transition-transform duration-200 hover:-translate-y-0.5"
                  style={{
                    background: isDark ? badge.bg : p.bg,
                    border: `1px solid ${badge.border}`,
                  }}
                >
                  <span className="text-xs font-bold" style={{ color: p.ink }}>
                    {badge.name}
                  </span>
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{
                      background: badge.color,
                      boxShadow: `0 0 8px ${badge.color}`,
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Segmented Switcher */}
      <div
        className="relative z-10 p-2 rounded-b-3xl grid grid-cols-3 gap-1.5"
        style={{
          borderTop: `1px solid ${p.border}`,
          background: p.bgSubtle,
        }}
      >
        {[
          { key: 'id' as const, label: '3D Pass', icon: <CreditCard size={12} /> },
          { key: 'code' as const, label: 'spec.ts', icon: <Terminal size={12} /> },
          { key: 'stack' as const, label: 'Stack', icon: <Cpu size={12} /> },
        ].map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold transition-all duration-200"
              style={{
                background: isActive ? p.accent : 'transparent',
                color: isActive ? p.accentInk : p.inkSecondary,
                border: 'none',
                cursor: 'pointer',
              }}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </SpotlightCard>
  );
};
