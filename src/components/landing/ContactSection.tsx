import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Mail,
  Github,
  Linkedin,
  ArrowUpRight,
  Copy,
  Check,
  Send,
  FileText,
  ArrowUp,
  Monitor,
  Film,
} from 'lucide-react';
import { CONTACT } from '../../data/portfolio';
import { useTheme } from '../../context/ThemeContext';
import { getPalette } from './themeTokens';

const TOPICS = [
  'Front-End / AI Role',
  'Web / Product Build',
  'UI/UX Design System',
  'General Hello',
];

export const ContactSection = () => {
  const { isDark } = useTheme();
  const navigate = useNavigate();
  const p = getPalette(isDark);

  const [topic, setTopic] = useState(TOPICS[0]);
  const [senderName, setSenderName] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(CONTACT.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleDispatch = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[${topic}] Inquiry from ${senderName.trim() || 'Portfolio Visitor'}`
    );
    const body = encodeURIComponent(
      `${message.trim() || `Hi Aaron, I'd love to discuss a ${topic.toLowerCase()} opportunity with you.`}\n\n— ${senderName.trim() || 'Sent via aarvieve portfolio'}`
    );
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <section
        id="contact"
        className="relative py-20 lg:py-28"
        style={{
          background: p.bgElevated,
          borderBottom: `1px solid ${p.border}`,
        }}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Monumental Closing Column */}
            <div className="lg:col-span-6 space-y-8">
              <div>
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] mb-3" style={{ color: p.accent }}>
                  07 / Commission &amp; Contact
                </div>
                <h2
                  className="m-0 font-extrabold tracking-tight"
                  style={{
                    fontSize: 'clamp(2.4rem, 4.5vw, 4.1rem)',
                    lineHeight: 1.02,
                    letterSpacing: '-0.045em',
                    color: p.ink,
                  }}
                >
                  Let&apos;s engineer something{' '}
                  <span className="font-editorial italic font-normal" style={{ color: p.accent }}>
                    unmistakable.
                  </span>
                </h2>
              </div>

              <p className="m-0 text-base leading-[1.8] max-w-lg" style={{ color: p.inkSecondary }}>
                Whether you&apos;re hiring a Front-End AI Engineer, launching an ambitious product,
                or elevating a design system—I respond quickly and love thoughtful technical
                conversations.
              </p>

              {/* Direct Channels Ledger */}
              <div
                className="rounded-2xl overflow-hidden"
                style={{
                  background: p.bg,
                  border: `1px solid ${p.border}`,
                }}
              >
                {[
                  {
                    icon: <Mail size={15} />,
                    label: 'Direct Email',
                    val: CONTACT.email,
                    href: `mailto:${CONTACT.email}`,
                    extra: (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          handleCopyEmail();
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-mono-tech text-[10px] uppercase"
                        style={{
                          background: copied ? p.emeraldSoft : p.bgElevated,
                          border: `1px solid ${copied ? p.emerald : p.border}`,
                          color: copied ? p.emerald : p.inkSecondary,
                          cursor: 'pointer',
                        }}
                      >
                        {copied ? <Check size={11} /> : <Copy size={11} />}
                        <span>{copied ? 'Copied' : 'Copy'}</span>
                      </button>
                    ),
                  },
                  {
                    icon: <Github size={15} />,
                    label: 'GitHub',
                    val: `github.com/${CONTACT.github.handle.replace('@', '')}`,
                    href: CONTACT.github.url,
                  },
                  {
                    icon: <Linkedin size={15} />,
                    label: 'LinkedIn',
                    val: CONTACT.linkedin.handle,
                    href: CONTACT.linkedin.url,
                  },
                  {
                    icon: <FileText size={15} />,
                    label: 'Curriculum Vitae',
                    val: 'Download Latest Resume (PDF)',
                    href: CONTACT.cv,
                  },
                ].map((item, idx, arr) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith('mailto:') ? undefined : '_blank'}
                    rel={item.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                    className="px-5 py-4 flex items-center gap-4 transition-colors"
                    style={{
                      borderBottom: idx < arr.length - 1 ? `1px solid ${p.border}` : 'none',
                      textDecoration: 'none',
                      color: p.ink,
                    }}
                  >
                    <span
                      className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                      style={{
                        background: p.accentSoft,
                        color: p.accent,
                        border: `1px solid ${p.accentBorder}`,
                      }}
                    >
                      {item.icon}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="font-mono-tech text-[10px] uppercase tracking-[0.14em]" style={{ color: p.inkMuted }}>
                        {item.label}
                      </div>
                      <div className="text-sm font-semibold truncate" style={{ color: p.ink }}>
                        {item.val}
                      </div>
                    </div>
                    {item.extra || <ArrowUpRight size={15} style={{ color: p.inkMuted }} />}
                  </a>
                ))}
              </div>
            </div>

            {/* Right Interactive Quick-Brief Composer */}
            <form
              onSubmit={handleDispatch}
              className="lg:col-span-6 p-7 sm:p-9 rounded-3xl space-y-6"
              style={{
                background: p.bg,
                border: `1px solid ${p.borderStrong}`,
              }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em]" style={{ color: p.accent }}>
                    Quick Brief Composer
                  </div>
                  <h3 className="m-0 text-xl font-extrabold tracking-tight mt-1" style={{ color: p.ink }}>
                    Send a direct note
                  </h3>
                </div>
                <span
                  className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full"
                  style={{
                    background: p.emeraldSoft,
                    color: p.emerald,
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: p.emerald }} />
                  Fast Reply
                </span>
              </div>

              {/* Topic Selector */}
              <div className="space-y-2.5">
                <label className="block font-mono-tech text-[10px] uppercase tracking-[0.16em]" style={{ color: p.inkMuted }}>
                  01 · Select Inquiry Type
                </label>
                <div className="flex flex-wrap gap-2">
                  {TOPICS.map((t) => {
                    const selected = topic === t;
                    return (
                      <button
                        type="button"
                        key={t}
                        onClick={() => setTopic(t)}
                        className="px-3.5 py-2 rounded-xl text-xs font-semibold transition-all"
                        style={{
                          background: selected ? p.accent : p.bgElevated,
                          color: selected ? p.accentInk : p.inkSecondary,
                          border: `1px solid ${selected ? p.accent : p.border}`,
                          cursor: 'pointer',
                        }}
                      >
                        {t}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Name */}
              <div className="space-y-2">
                <label
                  htmlFor="brief-name"
                  className="block font-mono-tech text-[10px] uppercase tracking-[0.16em]"
                  style={{ color: p.inkMuted }}
                >
                  02 · Your Name / Organization
                </label>
                <input
                  id="brief-name"
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="e.g. Alex Rivera · Acme Labs"
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-colors"
                  style={{
                    background: p.bgElevated,
                    border: `1px solid ${p.border}`,
                    color: p.ink,
                  }}
                />
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label
                  htmlFor="brief-message"
                  className="block font-mono-tech text-[10px] uppercase tracking-[0.16em]"
                  style={{ color: p.inkMuted }}
                >
                  03 · Project or Role Context
                </label>
                <textarea
                  id="brief-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share what you're building, timeline, or how I can contribute..."
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none resize-none transition-colors"
                  style={{
                    background: p.bgElevated,
                    border: `1px solid ${p.border}`,
                    color: p.ink,
                  }}
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <span className="font-mono-tech text-[11px]" style={{ color: p.inkMuted }}>
                  Opens pre-filled email to {CONTACT.email}
                </span>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-xs font-bold transition-transform duration-200 hover:-translate-y-0.5"
                  style={{
                    background: p.ink,
                    color: p.bg,
                    border: 'none',
                    cursor: 'pointer',
                  }}
                >
                  <Send size={14} />
                  <span>Compose &amp; Send</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* ── Editorial Colophon & Multi-OS Mode Portal Footer ────────────────── */}
      <footer style={{ background: p.bg }}>
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 space-y-8">
          {/* Interactive OS Mode Portal */}
          <div
            className="p-6 rounded-2xl flex flex-wrap items-center justify-between gap-6"
            style={{
              background: p.bgElevated,
              border: `1px solid ${p.border}`,
            }}
          >
            <div>
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] mb-1" style={{ color: p.accent }}>
                Interactive Alternate Universes
              </div>
              <div className="text-sm font-bold" style={{ color: p.ink }}>
                Experience this portfolio as a live desktop OS or cinematic showcase
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {[
                { label: 'macOS Mode', path: '/macos', icon: <Monitor size={13} /> },
                { label: 'Windows 11 Mode', path: '/windows', icon: <Monitor size={13} /> },
                { label: 'Cinematic Mode', path: '/cinematic', icon: <Film size={13} /> },
              ].map((mode) => (
                <button
                  key={mode.path}
                  onClick={() => navigate(mode.path)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5"
                  style={{
                    background: p.bg,
                    border: `1px solid ${p.borderStrong}`,
                    color: p.ink,
                    cursor: 'pointer',
                  }}
                >
                  <span style={{ color: p.accent }}>{mode.icon}</span>
                  <span>{mode.label}</span>
                  <ArrowUpRight size={12} style={{ color: p.inkMuted }} />
                </button>
              ))}
            </div>
          </div>

          {/* Bottom Colophon Row */}
          <div
            className="pt-6 flex flex-wrap items-center justify-between gap-4 text-xs"
            style={{ borderTop: `1px solid ${p.border}` }}
          >
            <div className="flex items-center gap-3">
              <span className="font-bold text-base tracking-tight" style={{ color: p.ink }}>
                Aarvieve<span style={{ color: p.accent }}>.</span>
              </span>
              <span className="font-mono-tech text-[11px]" style={{ color: p.inkMuted }}>
                © 2026 Aaron M. Cañada · Quezon City, PH
              </span>
            </div>

            <div className="flex items-center gap-4">
              <span className="font-mono-tech text-[11px] hidden sm:inline" style={{ color: p.inkMuted }}>
                Press <kbd className="px-1.5 py-0.5 rounded border" style={{ borderColor: p.border }}>⌘K</kbd> anytime
              </span>
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono-tech text-[11px] font-semibold transition-colors"
                style={{
                  background: p.bgElevated,
                  border: `1px solid ${p.border}`,
                  color: p.inkSecondary,
                  cursor: 'pointer',
                }}
              >
                <ArrowUp size={12} style={{ color: p.accent }} />
                <span>Top</span>
              </button>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};
