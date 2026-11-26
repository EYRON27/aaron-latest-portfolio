import { useState, useEffect } from 'react';
import {
  Github,
  Linkedin,
  ArrowUpRight,
  ArrowDown,
  FileText,
  Clock,
  Compass,
  Copy,
  Check,
  Sparkles,
} from 'lucide-react';
import { CONTACT } from '../../data/portfolio';
import { AnimatedStatement } from './AnimatedStatement';
import { useTheme } from '../../context/ThemeContext';
import { getPalette } from './themeTokens';

const ROLES = [
  'Front-End AI Engineer',
  'UI/UX Systems Architect',
  'Full-Stack Web Builder',
  'Interactive Digital Craftsman',
];

export const HeroLeftPanel = () => {
  const { isDark } = useTheme();
  const p = getPalette(isDark);

  const [phtTime, setPhtTime] = useState('');
  const [roleIdx, setRoleIdx] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setPhtTime(
        now.toLocaleTimeString('en-US', {
          timeZone: 'Asia/Manila',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const t = setInterval(() => {
      setRoleIdx((curr) => (curr + 1) % ROLES.length);
    }, 3200);
    return () => clearInterval(t);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(CONTACT.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  return (
    <div
      className="flex flex-col justify-between px-5 sm:px-8 lg:px-12 xl:px-14 py-8 lg:py-11 relative border-b lg:border-b-0 lg:border-r"
      style={{
        borderColor: p.border,
      }}
    >
      {/* Top Telemetry Bar */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-8"
        style={{ borderBottom: `1px solid ${p.border}` }}
      >
        <div className="flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.08em] uppercase" style={{ color: p.inkMuted }}>
          <Compass size={12} style={{ color: p.accent }} />
          <span>14.6760° N · 121.0437° E</span>
          <span className="hidden sm:inline">· Quezon City, PH</span>
        </div>

        <div className="flex items-center gap-3">
          <div className="inline-flex items-center gap-1.5 font-mono-tech text-[11px]" style={{ color: p.inkSecondary }}>
            <Clock size={11} style={{ color: p.accent }} />
            <span>{phtTime || '12:00:00 PM'} PHT</span>
          </div>

          <div
            className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full font-mono-tech text-[10px] font-semibold uppercase tracking-[0.08em]"
            style={{
              background: p.emeraldSoft,
              border: `1px solid ${isDark ? 'rgba(52,211,153,0.28)' : 'rgba(5,150,105,0.25)'}`,
              color: p.emerald,
            }}
          >
            <span className="relative flex w-2 h-2">
              <span
                className="absolute inset-0 rounded-full animate-beacon"
                style={{ background: p.emerald }}
              />
              <span className="relative w-2 h-2 rounded-full" style={{ background: p.emerald }} />
            </span>
            <span>Open to Work</span>
          </div>
        </div>
      </div>

      {/* Main Editorial Centerpiece */}
      <div className="space-y-6 my-auto">
        {/* Current Affiliation Eyebrow */}
        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href="https://www.linkedin.com/posts/ca%C3%B1ada-aaron-m-352572352_flyrank-is-building-the-autopilot-for-organic-activity-7470102063142588416-0XyC"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 hover:-translate-y-0.5"
            style={{
              background: p.accentSoft,
              border: `1px solid ${p.accentBorder}`,
              color: p.ink,
              textDecoration: 'none',
            }}
          >
            <Sparkles size={12} style={{ color: p.accent }} />
            <span>
              Currently building at <strong style={{ color: p.accent }}>FlyRank AI</strong>
            </span>
            <ArrowUpRight size={12} style={{ color: p.accent }} />
          </a>

          <span
            className="font-mono-tech text-[11px] uppercase tracking-[0.12em] px-2.5 py-1.5 rounded-full"
            style={{
              background: p.bgSubtle,
              border: `1px solid ${p.border}`,
              color: p.inkMuted,
            }}
          >
            BSIT · QCU
          </span>
        </div>

        {/* Monumental Name Lockup */}
        <div>
          <h1
            className="m-0 font-extrabold tracking-tight"
            style={{
              fontSize: 'clamp(2.9rem, 5.4vw, 5.15rem)',
              lineHeight: 0.98,
              letterSpacing: '-0.045em',
              color: p.ink,
            }}
          >
            Aaron M.{' '}
            <span
              className="font-editorial italic font-normal inline-block"
              style={{
                fontSize: 'clamp(3.35rem, 6.2vw, 5.95rem)',
                color: p.accent,
                letterSpacing: '-0.02em',
                lineHeight: 0.92,
              }}
            >
              Cañada.
            </span>
          </h1>

          {/* Smooth Kinetic Role Line */}
          <div className="mt-4 flex items-center gap-3 min-h-[2rem]">
            <span
              className="inline-block w-8 h-[1.5px]"
              style={{ background: p.accent }}
            />
            <span
              key={roleIdx}
              className="animate-kinetic-in text-base sm:text-lg font-semibold tracking-tight"
              style={{ color: p.inkSecondary }}
            >
              {ROLES[roleIdx]}
            </span>
          </div>
        </div>

        {/* Sharp, High-Conviction Narrative */}
        <p
          className="text-[15px] sm:text-base leading-[1.75] max-w-[600px] m-0"
          style={{ color: p.inkSecondary }}
        >
          I engineer{' '}
          <strong style={{ color: p.ink, fontWeight: 600 }}>autonomous AI interfaces</strong>,{' '}
          <strong style={{ color: p.ink, fontWeight: 600 }}>fluid design systems</strong>, and
          production full-stack products. Pairing{' '}
          <span style={{ color: p.accent, fontWeight: 600 }}>Google-certified UX craft</span> with
          React, TypeScript, Next.js, and modern AI workflows to turn complex problems into
          effortless digital experiences.
        </p>

        {/* Redesigned Impact Ledger */}
        <div className="pt-1">
          <AnimatedStatement />
        </div>

        {/* Action Dock */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold transition-all duration-200 hover:-translate-y-0.5"
            style={{
              background: p.accent,
              color: p.accentInk,
              textDecoration: 'none',
              boxShadow: isDark
                ? '0 10px 30px -10px rgba(240, 154, 54, 0.55)'
                : '0 10px 26px -10px rgba(201, 111, 18, 0.45)',
            }}
          >
            <span>Initiate Project</span>
            <ArrowUpRight size={16} />
          </a>

          <a
            href={CONTACT.cv}
            target="_blank"
            rel="noopener noreferrer"
            download="Aaron_Canada_CV.pdf"
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5"
            style={{
              background: p.bgElevated,
              border: `1px solid ${p.borderStrong}`,
              color: p.ink,
              textDecoration: 'none',
            }}
          >
            <FileText size={15} style={{ color: p.accent }} />
            <span>Curriculum Vitae</span>
          </a>

          <a
            href="#projects"
            className="inline-flex items-center gap-1.5 px-4 py-3.5 rounded-xl text-sm font-medium transition-colors"
            style={{
              color: p.inkSecondary,
              textDecoration: 'none',
            }}
          >
            <span>Selected Works</span>
            <ArrowDown size={14} style={{ color: p.accent }} />
          </a>

          {/* Compact Social + Copy Email */}
          <div className="flex items-center gap-2 sm:ml-auto">
            <button
              onClick={handleCopyEmail}
              className="h-11 px-3 rounded-xl inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-medium transition-all duration-200"
              style={{
                background: copiedEmail ? p.emeraldSoft : p.bgSubtle,
                border: `1px solid ${copiedEmail ? p.emerald : p.border}`,
                color: copiedEmail ? p.emerald : p.inkSecondary,
                cursor: 'pointer',
              }}
              title={`Copy ${CONTACT.email}`}
            >
              {copiedEmail ? <Check size={13} /> : <Copy size={13} />}
              <span className="hidden xl:inline">{copiedEmail ? 'Copied' : 'Email'}</span>
            </button>

            {[
              { href: CONTACT.github.url, icon: <Github size={16} />, label: 'GitHub' },
              { href: CONTACT.linkedin.url, icon: <Linkedin size={16} />, label: 'LinkedIn' },
            ].map((soc) => (
              <a
                key={soc.label}
                href={soc.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={soc.label}
                title={soc.label}
                className="w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  background: p.bgSubtle,
                  border: `1px solid ${p.border}`,
                  color: p.inkSecondary,
                  textDecoration: 'none',
                }}
              >
                {soc.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
