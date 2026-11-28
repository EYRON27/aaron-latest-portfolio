import {
  Mail,
  Github,
  Linkedin,
  ArrowUpRight,
  FileText,
  Sparkles,
} from 'lucide-react';
import { CONTACT } from '../../data/portfolio';
import { useTheme } from '../../context/ThemeContext';
import { getPalette } from './themeTokens';
import { SpotlightCard } from './SpotlightCard';

export const HeroLeftPanel = () => {
  const { isDark } = useTheme();
  const p = getPalette(isDark);

  return (
    <SpotlightCard
      className="h-full rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6"
      style={{
        background: p.bgElevated,
        border: `1px solid ${p.borderStrong}`,
      }}
    >
      {/* Top Chamber Label + Exact Engineering Statement */}
      <div className="space-y-5 relative z-10">
        <div className="flex items-center justify-between">
          <span
            className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.18em] inline-flex items-center gap-1.5"
            style={{ color: p.accent }}
          >
            <Sparkles size={11} />
            01 // ARCHITECTURAL BRIEF
          </span>
          <span className="font-mono-tech text-[10px]" style={{ color: p.inkMuted }}>
            AARVIEVE.DEV
          </span>
        </div>

        <p
          className="m-0 text-[15px] sm:text-base leading-[1.8]"
          style={{ color: p.inkSecondary }}
        >
          Engineering scalable web architectures and AI-driven interfaces with pixel-perfect
          precision. Rooted in{' '}
          <strong style={{ color: p.ink, fontWeight: 700 }}>React</strong>,{' '}
          <strong style={{ color: p.ink, fontWeight: 700 }}>TypeScript</strong>,{' '}
          <strong style={{ color: p.ink, fontWeight: 700 }}>Next.js</strong>, and{' '}
          <strong style={{ color: p.accent, fontWeight: 700 }}>Autonomous AI Systems</strong>.
        </p>
      </div>

      {/* Magnetic Action Chamber */}
      <div className="space-y-3 relative z-10">
        {/* Primary CTA */}
        <a
          href="#contact"
          className="w-full flex items-center justify-between px-5 py-3.5 rounded-2xl font-bold text-sm transition-all duration-200 hover:-translate-y-0.5"
          style={{
            background: `linear-gradient(135deg, #f97316 0%, ${p.accent} 100%)`,
            color: '#ffffff',
            textDecoration: 'none',
            boxShadow: '0 12px 30px -10px rgba(249,115,22,0.55)',
          }}
        >
          <span className="inline-flex items-center gap-2">
            <Mail size={15} />
            Initiate Project
          </span>
          <ArrowUpRight size={16} />
        </a>

        {/* Secondary Pair: CV & Selected Works */}
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={CONTACT.cv}
            target="_blank"
            rel="noopener noreferrer"
            download="Aaron_Canada_CV.pdf"
            className="flex items-center justify-center gap-2 px-3.5 py-3 rounded-xl text-xs font-bold transition-all duration-200 hover:-translate-y-0.5"
            style={{
              background: p.bg,
              border: `1px solid ${p.borderStrong}`,
              color: p.ink,
              textDecoration: 'none',
            }}
          >
            <FileText size={14} style={{ color: p.accent }} />
            <span>Curriculum Vitae</span>
          </a>

          <a
            href="#projects"
            className="flex items-center justify-center gap-1.5 px-3.5 py-3 rounded-xl text-xs font-bold transition-all duration-200 hover:-translate-y-0.5"
            style={{
              background: p.bg,
              border: `1px solid ${p.border}`,
              color: p.inkSecondary,
              textDecoration: 'none',
            }}
          >
            <span>Selected Works</span>
            <ArrowUpRight size={13} style={{ color: p.accent }} />
          </a>
        </div>

        {/* Social Bar */}
        <div
          className="pt-3 grid grid-cols-2 gap-2.5"
          style={{ borderTop: `1px solid ${p.border}` }}
        >
          {[
            { href: CONTACT.github.url, icon: <Github size={14} />, label: 'GitHub', sub: CONTACT.github.handle },
            { href: CONTACT.linkedin.url, icon: <Linkedin size={14} />, label: 'LinkedIn', sub: 'Profile' },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl transition-all duration-200 hover:-translate-y-0.5"
              style={{
                background: p.bgSubtle,
                border: `1px solid ${p.border}`,
                color: p.ink,
                textDecoration: 'none',
              }}
            >
              <span style={{ color: p.accent }}>{item.icon}</span>
              <div className="min-w-0">
                <div className="text-[11px] font-bold leading-none">{item.label}</div>
                <div className="font-mono-tech text-[9.5px] truncate mt-0.5" style={{ color: p.inkMuted }}>
                  {item.sub}
                </div>
              </div>
              <ArrowUpRight size={11} className="ml-auto shrink-0" style={{ color: p.inkMuted }} />
            </a>
          ))}
        </div>
      </div>
    </SpotlightCard>
  );
};
