import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Mail,
  Github,
  Linkedin,
  ArrowUpRight,
  Copy,
  Check,
  Monitor,
  Film,
  ArrowUp,
} from 'lucide-react';
import { CONTACT } from '../../data/portfolio';
import { useTheme } from '../../context/ThemeContext';
import { getPalette } from './themeTokens';
import { SpotlightCard } from './SpotlightCard';

export const ContactSection = () => {
  const { isDark } = useTheme();
  const navigate = useNavigate();
  const p = getPalette(isDark);

  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(CONTACT.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <>
      <section
        id="contact"
        className="relative py-20 lg:py-28"
        style={{
          background: p.bg,
          borderBottom: `1px solid ${p.border}`,
        }}
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-6">
          {/* Giant Editorial Closing Poster */}
          <SpotlightCard
            className="rounded-3xl p-7 sm:p-10 lg:p-14"
            style={{
              background: isDark
                ? 'radial-gradient(circle at 80% 20%, rgba(245,158,11,0.14) 0%, #101014 60%)'
                : 'radial-gradient(circle at 80% 20%, rgba(217,119,6,0.12) 0%, #ffffff 62%)',
              border: `1px solid ${p.borderStrong}`,
            }}
          >
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Monumental Headline + Exact Original Copy */}
              <div className="lg:col-span-7 space-y-6">
                <div className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: p.accent }}>
                  07 // Get In Touch
                </div>

                <h2
                  className="m-0 font-extrabold tracking-tight"
                  style={{
                    fontSize: 'clamp(2.4rem, 5vw, 4.4rem)',
                    lineHeight: 1.0,
                    letterSpacing: '-0.045em',
                    color: p.ink,
                  }}
                >
                  Let&apos;s make something{' '}
                  <span className="font-editorial italic font-normal" style={{ color: p.accent }}>
                    amazing
                  </span>{' '}
                  together<span style={{ color: p.accent }}>.</span>
                </h2>

                <p className="m-0 text-base leading-[1.75] max-w-xl" style={{ color: p.inkSecondary }}>
                  I&apos;m always open to new projects, collaborations, or just a good conversation.
                  Start by{' '}
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="font-bold underline decoration-1 underline-offset-4"
                    style={{ color: p.accent }}
                  >
                    saying hi
                  </a>
                  .
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl text-sm font-bold transition-transform hover:-translate-y-0.5"
                    style={{
                      background: p.accent,
                      color: p.accentInk,
                      textDecoration: 'none',
                      boxShadow: '0 14px 30px -10px rgba(245,158,11,0.5)',
                    }}
                  >
                    <Mail size={16} />
                    <span>Send Message</span>
                    <ArrowUpRight size={15} />
                  </a>

                  <button
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl text-xs font-mono-tech font-bold transition-all hover:-translate-y-0.5"
                    style={{
                      background: copied ? p.emeraldSoft : p.bg,
                      border: `1px solid ${copied ? p.emerald : p.borderStrong}`,
                      color: copied ? p.emerald : p.ink,
                      cursor: 'pointer',
                    }}
                  >
                    {copied ? <Check size={14} /> : <Copy size={14} style={{ color: p.accent }} />}
                    <span>{copied ? 'Copied Email!' : CONTACT.email}</span>
                  </button>
                </div>
              </div>

              {/* Right Interactive Contact Tiles */}
              <div className="lg:col-span-5 flex flex-col gap-3">
                {[
                  {
                    icon: <Mail size={18} />,
                    label: 'Email',
                    val: CONTACT.email,
                    href: `mailto:${CONTACT.email}`,
                    color: '#f59e0b',
                  },
                  {
                    icon: <Github size={18} />,
                    label: 'GitHub',
                    val: CONTACT.github.url.replace('https://', ''),
                    href: CONTACT.github.url,
                    color: isDark ? '#ffffff' : '#111111',
                  },
                  {
                    icon: <Linkedin size={18} />,
                    label: 'LinkedIn',
                    val: CONTACT.linkedin.handle,
                    href: CONTACT.linkedin.url,
                    color: '#0a66c2',
                  },
                ].map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    target={l.href.startsWith('mailto:') ? undefined : '_blank'}
                    rel={l.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                    className="group flex items-center gap-4 p-4 rounded-2xl transition-all duration-200 hover:translate-x-1.5"
                    style={{
                      background: p.bg,
                      border: `1px solid ${p.border}`,
                      textDecoration: 'none',
                      color: p.ink,
                    }}
                  >
                    <span
                      className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                      style={{ background: `${l.color}1c`, color: l.color }}
                    >
                      {l.icon}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.14em]" style={{ color: p.inkMuted }}>
                        {l.label}
                      </div>
                      <div className="text-sm font-bold truncate" style={{ color: p.ink }}>
                        {l.val}
                      </div>
                    </div>
                    <ArrowUpRight
                      size={15}
                      className="shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      style={{ color: p.accent }}
                    />
                  </a>
                ))}
              </div>
            </div>
          </SpotlightCard>

          {/* Alternate OS Mode Switch Strip */}
          <div
            className="rounded-2xl px-6 py-4 flex flex-wrap items-center justify-between gap-4"
            style={{
              background: p.bgElevated,
              border: `1px solid ${p.border}`,
            }}
          >
            <div className="flex items-center gap-2.5">
              <span className="font-mono-tech text-[10.5px] font-bold uppercase tracking-[0.16em]" style={{ color: p.accent }}>
                UI Mode
              </span>
              <span className="text-xs font-medium" style={{ color: p.inkSecondary }}>
                Switch between interactive portfolio environments
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {[
                { label: 'macOS Mode', path: '/macos', icon: <Monitor size={12} /> },
                { label: 'Windows Mode', path: '/windows', icon: <Monitor size={12} /> },
                { label: 'Cinematic Mode', path: '/cinematic', icon: <Film size={12} /> },
              ].map((m) => (
                <button
                  key={m.path}
                  onClick={() => navigate(m.path)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-transform hover:-translate-y-0.5"
                  style={{
                    background: p.bg,
                    border: `1px solid ${p.borderStrong}`,
                    color: p.ink,
                    cursor: 'pointer',
                  }}
                >
                  <span style={{ color: p.accent }}>{m.icon}</span>
                  <span>{m.label}</span>
                  <ArrowUpRight size={11} style={{ color: p.inkMuted }} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer with comfortable clearance above Floating Bottom Dock */}
      <footer
        className="pt-8 pb-24 md:pb-28"
        style={{ background: p.bg }}
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-wrap items-center justify-between gap-4">
          <span className="font-black text-lg tracking-tight" style={{ color: p.ink }}>
            Aarvieve<span style={{ color: p.accent }}>.</span>
          </span>
          <span className="font-mono-tech text-xs" style={{ color: p.inkMuted }}>
            © 2025 Aaron M. Cañada · All Rights Reserved
          </span>
          <div className="flex items-center gap-3">
            <span className="font-mono-tech text-xs" style={{ color: p.inkMuted }}>
              Design by Aarvieve
            </span>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{
                background: p.bgElevated,
                border: `1px solid ${p.border}`,
                color: p.accent,
                cursor: 'pointer',
              }}
              aria-label="Scroll to top"
              title="Back to top"
            >
              <ArrowUp size={13} />
            </button>
          </div>
        </div>
      </footer>
    </>
  );
};
