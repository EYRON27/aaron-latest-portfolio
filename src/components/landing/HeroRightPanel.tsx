import { useState } from 'react';
import {
  Copy,
  Check,
  CreditCard,
  Terminal,
  Cpu,
  RotateCcw,
  Move,
  Sparkles,
} from 'lucide-react';
import { PERSONAL, CONTACT, CERTIFICATIONS, PROJECTS } from '../../data/portfolio';
import { useTheme } from '../../context/ThemeContext';
import DraggableID from '../DraggableID';
import { getPalette } from './themeTokens';

export const HeroRightPanel = () => {
  const { isDark } = useTheme();
  const p = getPalette(isDark);

  const [activeTab, setActiveTab] = useState<'id' | 'code' | 'stack'>('id');
  const [passKey, setPassKey] = useState(0);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(CONTACT.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const stackMatrix = [
    { name: 'React & Next.js', tier: 'Core UI', level: 'Production' },
    { name: 'TypeScript', tier: 'Language', level: 'Strict' },
    { name: 'AI Workflows', tier: 'FlyRank AI', level: 'Active' },
    { name: 'Tailwind CSS', tier: 'Design Sys', level: 'Expert' },
    { name: 'Node & Express', tier: 'Backend', level: 'Full-Stack' },
    { name: 'Figma UX/UI', tier: 'Google Cert', level: 'Systems' },
    { name: 'Flutter & Dart', tier: 'Mobile', level: 'Cross-Plat' },
    { name: 'Supabase / SQL', tier: 'Data', level: 'Relational' },
  ];

  return (
    <div
      className="relative flex flex-col items-center justify-center px-5 sm:px-8 lg:px-10 py-10 overflow-hidden"
      style={{
        background: isDark
          ? 'radial-gradient(circle at 50% 35%, rgba(240,154,54,0.09) 0%, rgba(10,10,12,0) 60%)'
          : 'radial-gradient(circle at 50% 35%, rgba(201,111,18,0.1) 0%, rgba(246,244,239,0) 62%)',
      }}
    >
      {/* Blueprint Dot Matrix */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: isDark
            ? 'radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)'
            : 'radial-gradient(circle, rgba(20,20,19,0.09) 1px, transparent 1px)',
          backgroundSize: '26px 26px',
          maskImage: 'radial-gradient(ellipse 75% 75% at 50% 50%, black 40%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 75% 75% at 50% 50%, black 40%, transparent 100%)',
        }}
      />

      {/* Architectural Museum Specimen Pedestal */}
      <div
        className={`relative z-10 w-full max-w-[430px] rounded-3xl transition-all duration-300 ${
          activeTab === 'id' ? 'overflow-visible' : 'overflow-hidden'
        }`}
        style={{
          background: isDark ? 'rgba(17, 17, 20, 0.88)' : 'rgba(255, 255, 255, 0.92)',
          border: `1px solid ${p.borderStrong}`,
          backdropFilter: 'blur(20px)',
          boxShadow: isDark
            ? '0 32px 80px -24px rgba(0, 0, 0, 0.85), inset 0 1px 0 rgba(255,255,255,0.06)'
            : '0 28px 70px -24px rgba(20, 20, 19, 0.14), inset 0 1px 0 rgba(255,255,255,0.9)',
        }}
      >
        {/* Top Architectural Specimen Bar */}
        <div
          className="px-5 py-3.5 rounded-t-3xl flex items-center justify-between gap-2"
          style={{
            borderBottom: `1px solid ${p.border}`,
            background: p.bgSubtle,
          }}
        >
          <div className="flex items-center gap-2">
            <span
              className="w-2 h-2 rounded-full"
              style={{ background: p.accent, boxShadow: `0 0 10px ${p.accent}` }}
            />
            <span
              className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.18em]"
              style={{ color: p.inkSecondary }}
            >
              {activeTab === 'id'
                ? 'Artifact // 01 · Interactive Pass'
                : activeTab === 'code'
                  ? 'Artifact // 02 · dossier.ts'
                  : 'Artifact // 03 · Core Stack'}
            </span>
          </div>

          {activeTab === 'id' ? (
            <button
              onClick={() => setPassKey((k) => k + 1)}
              className="inline-flex items-center gap-1 font-mono-tech text-[10px] uppercase tracking-wider px-2 py-1 rounded-md transition-colors"
              style={{
                background: 'transparent',
                border: `1px solid ${p.border}`,
                color: p.inkMuted,
                cursor: 'pointer',
              }}
              title="Re-center 3D Pass"
            >
              <RotateCcw size={10} />
              <span>Reset</span>
            </button>
          ) : (
            <span className="font-mono-tech text-[10px]" style={{ color: p.inkMuted }}>
              v2026.4
            </span>
          )}
        </div>

        {/* Main Pedestal Stage */}
        <div className="relative min-h-[430px] flex flex-col justify-center">
          {/* Corner Registration Marks */}
          <span
            className="absolute top-3 left-3.5 font-mono-tech text-[11px] pointer-events-none select-none"
            style={{ color: p.borderStrong }}
          >
            ┌
          </span>
          <span
            className="absolute top-3 right-3.5 font-mono-tech text-[11px] pointer-events-none select-none"
            style={{ color: p.borderStrong }}
          >
            ┐
          </span>
          <span
            className="absolute bottom-3 left-3.5 font-mono-tech text-[11px] pointer-events-none select-none"
            style={{ color: p.borderStrong }}
          >
            └
          </span>
          <span
            className="absolute bottom-3 right-3.5 font-mono-tech text-[11px] pointer-events-none select-none"
            style={{ color: p.borderStrong }}
          >
            ┘
          </span>

          {/* TAB 1: Interactive 3D Draggable QCU Pass */}
          {activeTab === 'id' && (
            <div className="px-5 pt-4 pb-6 flex flex-col items-center justify-center animate-kinetic-in">
              <div
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono-tech text-[10px] uppercase tracking-[0.12em] mb-1"
                style={{
                  background: p.bgSubtle,
                  border: `1px solid ${p.border}`,
                  color: p.inkMuted,
                }}
              >
                <Move size={10} style={{ color: p.accent }} />
                <span>Grab, Tilt &amp; Swing 3D Pass</span>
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

          {/* TAB 2: TypeScript Profile Dossier */}
          {activeTab === 'code' && (
            <div
              className="p-6 font-mono-tech text-[12px] leading-[1.75] animate-kinetic-in"
              style={{ color: p.ink }}
            >
              <div className="mb-3" style={{ color: p.inkMuted }}>
                {`// Engineered profile · ${PERSONAL.location}`}
              </div>
              <div>
                <span style={{ color: '#e879f9' }}>export const</span>{' '}
                <span style={{ color: p.accent }}>aaron</span>
                <span style={{ color: p.inkMuted }}>: EngineerDossier = &#123;</span>
              </div>
              <div className="pl-4">
                <span style={{ color: p.inkMuted }}>role:</span>{' '}
                <span style={{ color: p.emerald }}>&apos;Front-End AI Engineer&apos;</span>,
              </div>
              <div className="pl-4">
                <span style={{ color: p.inkMuted }}>company:</span>{' '}
                <span style={{ color: p.emerald }}>&apos;FlyRank AI&apos;</span>,
              </div>
              <div className="pl-4">
                <span style={{ color: p.inkMuted }}>university:</span>{' '}
                <span style={{ color: p.emerald }}>&apos;QCU · BSIT&apos;</span>,
              </div>
              <div className="pl-4">
                <span style={{ color: p.inkMuted }}>shippedSystems:</span>{' '}
                <span style={{ color: p.accent }}>{PROJECTS.length + 2}</span>,
              </div>
              <div className="pl-4">
                <span style={{ color: p.inkMuted }}>credentials:</span>{' '}
                <span style={{ color: p.accent }}>{CERTIFICATIONS.length}</span>,
              </div>
              <div className="pl-4">
                <span style={{ color: p.inkMuted }}>stack:</span> [
                <span style={{ color: '#60a5fa' }}>&apos;React&apos;</span>,{' '}
                <span style={{ color: '#60a5fa' }}>&apos;TS&apos;</span>,{' '}
                <span style={{ color: '#60a5fa' }}>&apos;Next.js&apos;</span>,{' '}
                <span style={{ color: '#60a5fa' }}>&apos;AI&apos;</span>],
              </div>
              <div className="pl-4">
                <span style={{ color: p.inkMuted }}>availability:</span>{' '}
                <span style={{ color: p.emerald }}>&apos;Open for high-impact roles&apos;</span>,
              </div>
              <div style={{ color: p.inkMuted }}>&#125;;</div>

              <div className="mt-6 pt-4" style={{ borderTop: `1px solid ${p.border}` }}>
                <button
                  onClick={handleCopyEmail}
                  className="w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-[11px] font-semibold transition-all"
                  style={{
                    background: copied ? p.emeraldSoft : p.accentSoft,
                    border: `1px solid ${copied ? p.emerald : p.accentBorder}`,
                    color: copied ? p.emerald : p.accent,
                    cursor: 'pointer',
                  }}
                >
                  <span className="truncate">&gt; copy({CONTACT.email})</span>
                  <span className="inline-flex items-center gap-1 shrink-0">
                    {copied ? <Check size={12} /> : <Copy size={12} />}
                    <span>{copied ? 'COPIED' : 'RUN'}</span>
                  </span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 3: Core Stack Telemetry */}
          {activeTab === 'stack' && (
            <div className="p-6 space-y-4 animate-kinetic-in">
              <div className="flex items-center justify-between">
                <span
                  className="font-mono-tech text-[10px] uppercase tracking-[0.16em]"
                  style={{ color: p.inkMuted }}
                >
                  Production Proficiencies
                </span>
                <span
                  className="inline-flex items-center gap-1 font-mono-tech text-[10px]"
                  style={{ color: p.accent }}
                >
                  <Sparkles size={10} /> 8 Core Domains
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {stackMatrix.map((item) => (
                  <div
                    key={item.name}
                    className="p-3 rounded-xl transition-transform duration-200 hover:-translate-y-0.5"
                    style={{
                      background: p.bgSubtle,
                      border: `1px solid ${p.border}`,
                    }}
                  >
                    <div className="text-xs font-bold" style={{ color: p.ink }}>
                      {item.name}
                    </div>
                    <div className="mt-1 flex items-center justify-between font-mono-tech text-[10px]">
                      <span style={{ color: p.inkMuted }}>{item.tier}</span>
                      <span style={{ color: p.accent }}>{item.level}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div
                className="p-3 rounded-xl flex items-center justify-between font-mono-tech text-[11px]"
                style={{
                  background: p.accentSoft,
                  border: `1px solid ${p.accentBorder}`,
                  color: p.ink,
                }}
              >
                <span>Current Focus</span>
                <span className="font-semibold" style={{ color: p.accent }}>
                  Autonomous AI UIs
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Segmented Specimen Switcher */}
        <div
          className="p-2 rounded-b-3xl grid grid-cols-3 gap-1.5"
          style={{
            borderTop: `1px solid ${p.border}`,
            background: p.bgSubtle,
          }}
        >
          {[
            { key: 'id' as const, label: '3D Pass', icon: <CreditCard size={12} /> },
            { key: 'code' as const, label: 'dossier.ts', icon: <Terminal size={12} /> },
            { key: 'stack' as const, label: 'Stack', icon: <Cpu size={12} /> },
          ].map((tab) => {
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200"
                style={{
                  background: active ? p.accent : 'transparent',
                  color: active ? p.accentInk : p.inkSecondary,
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
      </div>
    </div>
  );
};
